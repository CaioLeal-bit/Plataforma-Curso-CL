import { CategoriaService, CursoService, ModuloService, AulaService } from '../service/CursoService.mjs';

const catSvc = new CategoriaService();
const cursoSvc = new CursoService();
const modSvc = new ModuloService();
const aulaSvc = new AulaService();

// ======== ADMIN: CURSOS ========
export function renderAdminCursos() {
    const tbody = document.getElementById('table-cursos');
    if(!tbody) return;
    const cursos = cursoSvc.listar();
    
    tbody.innerHTML = cursos.map(c => `
        <tr>
            <td class="fw-bold">${c.Titulo}</td>
            <td>${catSvc.buscarPorId(c.ID_Categoria)?.Nome || 'Sem Categoria'}</td>
            <td><span class="badge bg-secondary">${c.Nivel || 'N/A'}</span></td>
            <td>
                <button class="btn btn-sm btn-outline-danger" onclick="app.excluirCurso('${c.ID_Curso}')"><i class="bi bi-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

export function excluirCurso(id) {
    if(!confirm('Deseja excluir este curso?')) return;
    cursoSvc.excluirItem(id);
    renderAdminCursos();
}

export function openNewCourseModal() {
    const select = document.getElementById('curso-categoria-select');
    select.innerHTML = catSvc.listar().map(c => `<option value="${c.ID_Categoria}">${c.Nome}</option>`).join('');
    document.getElementById('form-curso').reset();
    new bootstrap.Modal(document.getElementById('modal-curso')).show();
}

export function salvarCursoBuilder(form) {
    try {
        const u = app.getCurrentUser();
        // 1. Salvar Curso
        const cur = cursoSvc.salvar({
            Titulo: form.titulo.value,
            Descricao: form.descricao.value,
            ID_Categoria: form.id_categoria.value,
            ID_Instrutor: u.ID_Usuario,
            Nivel: 'Intermediário'
        });

        // 2. Parse da arvore rapida
        const lines = form.querySelector('#curso-arvore').value.split('\n');
        let currentModulo = null;
        let modOrdem = 1;
        let aulaOrdem = 1;

        lines.forEach(line => {
            const txt = line.trim();
            if(!txt) return;
            if(txt.startsWith('-')) { // É aula
                if(currentModulo) {
                    aulaSvc.salvar({ ID_Modulo: currentModulo.ID_Modulo, Titulo: txt.substring(1).trim(), TipoConteudo: 'Vídeo', DuracaoMinutos: 15, Ordem: aulaOrdem++ });
                }
            } else { // É modulo
                currentModulo = modSvc.salvar({ ID_Curso: cur.ID_Curso, Titulo: txt, Ordem: modOrdem++ });
                aulaOrdem = 1;
            }
        });

        bootstrap.Modal.getInstance(document.getElementById('modal-curso')).hide();
        renderAdminCursos();
    } catch (e) {
        alert(e.message);
    }
}

// ======== ADMIN: CATEGORIAS ========
export function renderAdminCategorias() {
    const tbody = document.getElementById('table-categorias');
    if(!tbody) return;
    const categorias = catSvc.listar();
    
    // Adiciona botão na header da tab (hacky mas ok pra escopo)
    const btnContainer = document.getElementById('admin-action-btn');
    btnContainer.innerText = '+ Nova Categoria';
    btnContainer.onclick = () => new bootstrap.Modal(document.getElementById('modal-categoria')).show();

    tbody.innerHTML = categorias.map(c => `
        <tr>
            <td class="fw-bold">${c.Nome}</td>
            <td>${c.Descricao || ''}</td>
            <td>
                <button class="btn btn-sm btn-outline-danger" onclick="app.excluirCategoria('${c.ID_Categoria}')"><i class="bi bi-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

export function salvarCategoria(form) {
    try {
        catSvc.salvar({ Nome: form.nome.value, Descricao: form.descricao.value });
        bootstrap.Modal.getInstance(document.getElementById('modal-categoria')).hide();
        form.reset();
        renderAdminCategorias();
    } catch(e) { alert(e.message); }
}

export function excluirCategoria(id) {
    if(!confirm('Deseja deletar?')) return;
    catSvc.excluirItem(id);
    renderAdminCategorias();
}
