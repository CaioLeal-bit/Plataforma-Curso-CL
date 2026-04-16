import { UsuarioService } from '../service/UsuarioService.mjs';

const userSvc = new UsuarioService();

export function renderAdminUsuarios() {
    const tbody = document.getElementById('table-usuarios');
    if(!tbody) return;
    
    // Altera texto do botão pular (neste cenário de admin)
    const btnContainer = document.getElementById('admin-action-btn');
    if (btnContainer) btnContainer.classList.add('d-none'); // Esconde o botão de novo curso/categoria temporariamente

    const usuarios = userSvc.listar();
    
    tbody.innerHTML = usuarios.map(u => `
        <tr>
            <td class="fw-bold">${u.NomeCompleto}</td>
            <td>${u.Email}</td>
            <td><span class="badge ${u.Perfil === 'admin' ? 'bg-danger' : 'bg-primary'}">${u.Perfil.toUpperCase()}</span></td>
            <td>${new Date(u.DataCadastro).toLocaleDateString()}</td>
        </tr>
    `).join('');
}
