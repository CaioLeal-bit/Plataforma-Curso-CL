export function switchView(viewId) {
    const loginView = document.getElementById('login-view');
    const userView = document.getElementById('user-view');
    const adminView = document.getElementById('admin-view');
    const builderView = document.getElementById('admin-course-builder-view');
    const coursePlayerView = document.getElementById('course-player-view');
    const header = document.getElementById('main-header');

    // Hide all
    [loginView, userView, adminView, builderView, coursePlayerView].forEach(v => {
        if(v) { v.classList.add('hidden'); v.classList.remove('active'); }
    });

    if(viewId === 'login') {
        loginView.classList.remove('hidden'); loginView.classList.add('active');
        header.classList.add('hidden');
    } else if (viewId === 'aluno') {
        userView.classList.remove('hidden'); userView.classList.add('active');
        header.classList.remove('hidden');
        if(window.renderUserCourses) window.renderUserCourses();
    } else if (viewId === 'admin') {
        adminView.classList.remove('hidden'); adminView.classList.add('active');
        header.classList.remove('hidden');
        if(window.renderAdminCourses) window.renderAdminCourses();
        if(window.renderAdminTrilhas) window.renderAdminTrilhas();
    } else if (viewId === 'admin-builder') {
        builderView.classList.remove('hidden'); builderView.classList.add('active');
        header.classList.remove('hidden');
    } else if (viewId === 'player') {
        coursePlayerView.classList.remove('hidden'); coursePlayerView.classList.add('active');
        // Mantém header exposto ou não
    }
}

export function processLogin(form) {
    const userVal = form.username.value.trim();
    const passVal = form.password.value.trim();

    if (userVal === 'admin' && passVal === 'admin') {
        buildTabs('admin');
        switchView('admin');
    } else if (userVal === 'aluno' && passVal === 'aluno') {
        buildTabs('aluno');
        switchView('aluno');
    } else {
        alert('Use admin/admin ou aluno/aluno.');
    }
}

export function doLogout() {
    switchView('login');
}

export function buildTabs(role) {
    const navTabsContainer = document.getElementById('nav-tabs');
    navTabsContainer.innerHTML = '';
    
    const tabsConfig = {
        aluno: [
            { id: 'cursos', label: 'Meus Cursos', target: 'user-section-cursos' },
            { id: 'certificados', label: 'Certificados', target: 'user-section-certificados' },
            { id: 'financeiro', label: 'Financeiro', target: 'user-section-financeiro' }
        ],
        admin: [
            { id: 'cursos', label: 'Cursos', target: 'admin-section-cursos' },
            { id: 'trilhas', label: 'Trilhas', target: 'admin-section-trilhas' },
            { id: 'usuarios', label: 'Usuários', target: 'admin-section-usuarios' }
        ]
    };

    const tabs = tabsConfig[role];
    
    tabs.forEach((tab, index) => {
        const li = document.createElement('li');
        li.textContent = tab.label;
        li.dataset.target = tab.target;
        
        if(index === 0) li.classList.add('active');
        
        li.addEventListener('click', (e) => {
            document.querySelectorAll('#nav-tabs li').forEach(el => el.classList.remove('active'));
            e.target.classList.add('active');
            
            let containerId = role === 'admin' ? 'admin-content-area' : 'user-content-area';
            document.querySelectorAll(`#${containerId} .content-section`).forEach(sec => sec.style.display = 'none');
            
            const targetSection = document.getElementById(tab.target);
            if(targetSection) targetSection.style.display = 'block';
        });

        navTabsContainer.appendChild(li);
    });

    if(tabs.length > 0) {
        let containerId = role === 'admin' ? 'admin-content-area' : 'user-content-area';
        document.querySelectorAll(`#${containerId} .content-section`).forEach(sec => sec.style.display = 'none');
        const targetSection = document.getElementById(tabs[0].target);
        if(targetSection) targetSection.style.display = 'block';
    }
}
