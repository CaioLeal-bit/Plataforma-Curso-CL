import { TrilhaService } from '../service/TrilhaService.mjs';

const svc = new TrilhaService();

export function renderAdminTrilhas() {
    const tbody = document.getElementById('table-trilhas-body');
    const container = document.getElementById('table-trilhas-container');
    const emptyState = document.getElementById('trilhas-empty');
    if(!tbody) return;

    const lista = svc.listar();
    
    if(lista.length === 0) {
        container.classList.add('hidden');
        emptyState.classList.remove('hidden');
    } else {
        container.classList.remove('hidden');
        emptyState.classList.add('hidden');
        
        tbody.innerHTML = lista.map(t => `
            <tr>
                <td>${t.nome}</td>
                <td>${t.cursos || "A definir"}</td>
                <td>
                    <button class="btn-icon delete" onclick="excluirTrilha('${t.id}')">Excluir</button>
                </td>
            </tr>
        `).join('');
    }
}

export function openModalTrilha() {
    document.getElementById('modal-overlay').classList.remove('hidden');
    document.getElementById('modal-trilha').classList.remove('hidden');
}

export function closeModal() {
    document.getElementById('modal-overlay').classList.add('hidden');
    document.getElementById('modal-trilha').classList.add('hidden');
}

export function salvarTrilha(form) {
    const dados = {
        nome: form.querySelector('#trilha-nome').value,
        cursos: form.querySelector('#trilha-cursos').value
    };
    try {
        svc.salvar(dados);
        form.reset();
        closeModal();
        renderAdminTrilhas();
        alert('Trilha salva com sucesso!');
    } catch(e) {
        alert(e.message);
    }
}

export function excluirTrilha(id) {
    if(!confirm("Tem certeza que deseja excluir esta trilha?")) return;
    svc.excluir(id);
    renderAdminTrilhas();
}
