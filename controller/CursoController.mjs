import { CursoService } from '../service/CursoService.mjs';

const svc = new CursoService();

export function renderAdminCourses() {
  const tbody = document.getElementById('table-cursos-body');
  if(!tbody) return;
  const lista = svc.listar();
  tbody.innerHTML = lista.length === 0
    ? `<tr><td colspan="4" class="text-center text-muted">Nenhum curso cadastrado.</td></tr>`
    : lista.map(c => `
      <tr>
        <td>${c.title}</td>
        <td>${c.alunos || 0}</td>
        <td><span class="badge active">Ativo</span></td>
        <td>
          <button class="btn-icon" onclick="openCourseBuilder('${c.id}')">Editar</button>
          <button class="btn-icon delete" onclick="excluirCurso('${c.id}')">Excluir</button>
        </td>
      </tr>`
    ).join('');
}

export function excluirCurso(id) {
  if (!confirm('Confirma a exclusão do curso?')) return;
  svc.excluir(id);
  renderAdminCourses();
  renderUserCourses();
}

export function openCourseBuilder(courseId = null) {
    if(window.switchView) window.switchView('admin-builder');
    
    const titleInput = document.getElementById('builder-course-title');
    const descInput = document.getElementById('builder-course-desc');
    const alunosInput = document.getElementById('builder-course-alunos');
    const idInput = document.getElementById('builder-course-id');
    const moduleBuilderContainer = document.getElementById('module-builder-container');
    moduleBuilderContainer.innerHTML = '';

    if(courseId) {
        document.getElementById('builder-title').innerText = "Editar Curso";
        const course = svc.buscarPorId(courseId);
        if(course) {
            idInput.value = course.id;
            titleInput.value = course.title;
            descInput.value = course.desc || '';
            alunosInput.value = course.alunos || 0;
            
            course.modules.forEach(m => window.appendModuleToBuilder(m));
        }
    } else {
        document.getElementById('builder-title').innerText = "Criar Novo Curso";
        document.getElementById('course-basic-form').reset();
        idInput.value = 'c_' + Date.now();
        window.appendModuleToBuilder(); 
    }
}

export function saveCourse() {
    const id = document.getElementById('builder-course-id').value;
    const title = document.getElementById('builder-course-title').value;
    if(!title) { alert('Insira um título para o curso'); return; }

    const newCourse = {
        title: title,
        desc: document.getElementById('builder-course-desc').value,
        progress: 0,
        alunos: document.getElementById('builder-course-alunos').value,
        modules: []
    };

    const moduleCards = document.getElementById('module-builder-container').querySelectorAll('.module-builder-card');
    moduleCards.forEach(card => {
        const mTitle = card.querySelector('.mod-title-input').value || 'Módulo sem nome';
        const lessonInputs = card.querySelectorAll('.lesson-title-input');
        const lessons = Array.from(lessonInputs).map(inp => inp.value || 'Aula Sem Nome');
        
        newCourse.modules.push({ mTitle, lessons });
    });

    try {
        const existing = svc.buscarPorId(id);
        if(existing && id.startsWith('c1') || id.startsWith('c2')) {
            newCourse.progress = existing.progress;
            svc.atualizar(id, newCourse);
        } else if (existing) {
            newCourse.progress = existing.progress;
            svc.atualizar(id, newCourse);
        } else {
            svc.salvar(newCourse);
        }
        alert('Curso Salvo!');
        if(window.switchView) window.switchView('admin');
        renderAdminCourses();
    } catch(e) {
        alert(e.message);
    }
}

export function addModuleToBuilder() {
    window.appendModuleToBuilder();
}

export function appendModuleToBuilder(moduleData = { mTitle: '', lessons: [] }) {
    const container = document.getElementById('module-builder-container');
    const div = document.createElement('div');
    const idMod = Date.now() + Math.random();
    div.className = 'module-builder-card';
    div.id = 'mod-' + idMod;
    
    let lessonsList = '';
    moduleData.lessons.forEach((l, idx) => {
        lessonsList += `
        <li id="les-${idMod}-${idx}">
            <input type="text" class="lesson-title-input" placeholder="Nome da Aula" value="${l}">
            <button type="button" class="btn-icon delete" onclick="document.getElementById('les-${idMod}-${idx}').remove()">&times;</button>
        </li>`;
    });

    div.innerHTML = `
        <div class="module-header">
            <input type="text" class="mod-title-input" placeholder="Nome do Módulo" value="${moduleData.mTitle}">
            <button type="button" class="btn-icon delete" onclick="document.getElementById('mod-${idMod}').remove()">Excluir</button>
        </div>
        <ul class="lesson-builder-list" id="ul-${idMod}">
            ${lessonsList}
        </ul>
        <button type="button" class="btn-outline small" onclick="window.appendLessonToModule('ul-${idMod}', '')">+ Adicionar Aula</button>
    `;

    container.appendChild(div);
}

export function appendLessonToModule(ulId, lessonText) {
    const ulNode = document.getElementById(ulId);
    if(!ulNode) return;
    const li = document.createElement('li');
    const lid = Date.now() + Math.random();
    li.id = 'les-' + lid;
    li.innerHTML = `
        <input type="text" class="lesson-title-input" placeholder="Nome da Aula" value="${lessonText}">
        <button type="button" class="btn-icon delete" onclick="document.getElementById('les-${lid}').remove()">&times;</button>
    `;
    ulNode.appendChild(li);
}

// User Dashboard & Player
export function renderUserCourses() {
    const userCoursesGrid = document.getElementById('user-courses-grid');
    if(!userCoursesGrid) return;
    const courses = svc.listar();
    
    userCoursesGrid.innerHTML = '';
    courses.forEach(c => {
        const div = document.createElement('div');
        div.className = 'item-card card';
        div.innerHTML = `
            <div class="card-image bg-purple"></div>
            <h4>${c.title}</h4>
            <p>Progresso: ${c.progress || 0}%</p>
            <button class="btn-primary small" onclick="openCoursePlayer('${c.id}')">Continuar Assistindo</button>
        `;
        userCoursesGrid.appendChild(div);
    });
}

export function openCoursePlayer(courseId) {
    const course = svc.buscarPorId(courseId);
    if(!course) return;

    if(window.switchView) window.switchView('player');
    
    document.getElementById('player-course-title').innerText = course.title;
    const playerAccordionList = document.getElementById('player-accordion-list');
    playerAccordionList.innerHTML = '';

    course.modules.forEach((mod, idx) => {
        const modDiv = document.createElement('div');
        modDiv.className = `accordion-item ${idx === 0 ? 'active' : ''}`;
        
        let lessonsHtml = '';
        mod.lessons.forEach((l, lIdx) => {
            const isActive = (idx === 0 && lIdx === 0) ? 'active-lesson' : '';
            lessonsHtml += `<li class="${isActive}" onclick="window.changeLesson(this, '${l}')">${l}</li>`;
            if(isActive) {
                document.getElementById('current-lesson-title').innerText = l;
            }
        });

        modDiv.innerHTML = `
            <div class="accordion-header" onclick="window.toggleAccordion(this.parentElement)">
                <h4>${mod.mTitle}</h4>
                <span>${mod.lessons.length} Aulas</span>
            </div>
            <div class="accordion-content" style="display: ${idx === 0 ? 'block' : 'none'};">
                <ul class="lesson-list">
                    ${lessonsHtml}
                </ul>
            </div>
        `;
        
        playerAccordionList.appendChild(modDiv);
    });
}

export function toggleAccordion(modDiv) {
    const content = modDiv.querySelector('.accordion-content');
    if(modDiv.classList.contains('active')) {
        modDiv.classList.remove('active');
        content.style.display = 'none';
    } else {
        modDiv.classList.add('active');
        content.style.display = 'block';
    }
}

export function changeLesson(liElement, title) {
    document.querySelectorAll('.lesson-list li').forEach(el => el.classList.remove('active-lesson'));
    liElement.classList.add('active-lesson');
    document.getElementById('current-lesson-title').innerText = title;
}
