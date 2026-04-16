import { UsuarioService } from '../service/UsuarioService.mjs';

const userSvc = new UsuarioService();

export function initAuth() {
    const loggedIn = localStorage.getItem('currentUser');
    if(loggedIn) {
        const user = JSON.parse(loggedIn);
        switchView(user.Perfil === 'admin' ? 'admin' : 'aluno');
    } else {
        switchView('login');
    }
}

export function processLogin(form) {
    try {
        const u = userSvc.autenticar(form.email.value, form.password.value);
        localStorage.setItem('currentUser', JSON.stringify(u));
        switchView(u.Perfil === 'admin' ? 'admin' : 'aluno');
        form.reset();
    } catch (e) {
        alert(e.message);
    }
}

export function processRegister(form) {
    try {
        const novoUser = {
            NomeCompleto: form.nome.value,
            Email: form.email.value,
            SenhaHash: form.password.value,
            Perfil: 'aluno'
        };
        const u = userSvc.salvar(novoUser);
        alert('Cadastro realizado com sucesso! Fazendo login...');
        localStorage.setItem('currentUser', JSON.stringify(u));
        switchView('aluno');
        form.reset();
    } catch (e) {
        alert(e.message);
    }
}

export function doLogout() {
    localStorage.removeItem('currentUser');
    switchView('login');
}

export function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser'));
}

export function switchView(viewId) {
    // Esconder tudo
    document.querySelectorAll('.view-section').forEach(v => v.classList.add('d-none'));
    
    // Mostar target
    const target = document.getElementById(`view-${viewId}`);
    if(target) target.classList.remove('d-none');

    // Navbar toggle
    const navbar = document.getElementById('main-navbar');
    if (viewId === 'login') {
        navbar.classList.add('d-none');
    } else {
        navbar.classList.remove('d-none');
        const role = viewId === 'player' ? 'aluno' : viewId;
        buildNavbar(role);
    }

    // Callbacks do ciclo de vida da tela
    if (viewId === 'admin') {
        if(window.app && window.app.renderAdminCursos) window.app.renderAdminCursos();
    } else if (viewId === 'aluno') {
        if(window.app && window.app.renderAlunoCursos) window.app.renderAlunoCursos();
        if(window.app && window.app.renderFinanceiro) window.app.renderFinanceiro();
    }
}

function buildNavbar(role) {
    const ul = document.getElementById('nav-tabs');
    const user = getCurrentUser();
    if(user) document.getElementById('user-greeting').innerText = `Olá, ${user.NomeCompleto}`;

    ul.innerHTML = '';
    
    const tabs = role === 'admin' ? [
        { id: 'cursos', label: 'Cursos', target: 'admin-tab-cursos' },
        { id: 'categorias', label: 'Categorias', target: 'admin-tab-categorias' },
        { id: 'usuarios', label: 'Usuários', target: 'admin-tab-usuarios' }
    ] : [
        { id: 'cursos', label: 'Meus Cursos', target: 'aluno-tab-cursos' },
        { id: 'certificados', label: 'Certificados', target: 'aluno-tab-certificados' },
        { id: 'financeiro', label: 'Financeiro / Planos', target: 'aluno-tab-financeiro' }
    ];

    tabs.forEach((tab, index) => {
        const li = document.createElement('li');
        li.className = 'nav-item';
        li.innerHTML = `<a class="nav-link ${index === 0 ? 'active' : ''}" href="#" onclick="app.switchTab('${role}', '${tab.target}', this)">${tab.label}</a>`;
        ul.appendChild(li);
        
        // Hide all target sections
        document.getElementById(tab.target)?.classList.add('d-none');
    });

    if(tabs.length > 0) {
        document.getElementById(tabs[0].target)?.classList.remove('d-none');
    }
}

export function switchTab(role, targetId, linkElement) {
    // Garante que a view principal correta está aparecendo (ex: tira o usuário do Player)
    document.querySelectorAll('.view-section').forEach(v => v.classList.add('d-none'));
    const roleContainer = document.getElementById(`view-${role}`);
    if(roleContainer) roleContainer.classList.remove('d-none');

    // Hide all tabs in this role
    const tabs = roleContainer.querySelectorAll(':scope > div[id^="'+role+'-tab-"]');
    tabs.forEach(t => t.classList.add('d-none'));
    
    // Show target
    const target = document.getElementById(targetId);
    if(target) target.classList.remove('d-none');

    // Update nav active state
    document.querySelectorAll('#nav-tabs .nav-link').forEach(el => el.classList.remove('active'));
    linkElement.classList.add('active');
    
    // Callbacks especificos de aba
    if (targetId === 'admin-tab-categorias' && window.app.renderAdminCategorias) window.app.renderAdminCategorias();
    if (targetId === 'admin-tab-usuarios' && window.app.renderAdminUsuarios) window.app.renderAdminUsuarios();
    if (targetId === 'aluno-tab-certificados' && window.app.renderCertificados) window.app.renderCertificados();
    if (targetId === 'aluno-tab-financeiro' && window.app.renderFinanceiro) window.app.renderFinanceiro();
}
