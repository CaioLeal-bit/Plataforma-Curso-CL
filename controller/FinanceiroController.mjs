import { PlanoService, AssinaturaService, PagamentoService } from '../service/FinanceiroService.mjs';

const pSvc = new PlanoService();
const aSvc = new AssinaturaService();
const pagSvc = new PagamentoService();

let planoSelecionado = null;

export function renderFinanceiro() {
    const grid = document.getElementById('planos-list');
    if(!grid) return;
    
    const planos = pSvc.listar();
    const u = app.getCurrentUser();
    const minhasAssinaturas = aSvc.buscarTodosPor('ID_Usuario', u.ID_Usuario);
    
    grid.innerHTML = planos.map(p => {
        const temPlano = minhasAssinaturas.find(a => a.ID_Plano === p.ID_Plano);
        
        const btnHtml = temPlano 
            ? `<button type="button" class="btn btn-lg btn-secondary mt-auto" disabled><i class="bi bi-check-circle"></i> Seu Plano</button>`
            : `<button type="button" class="btn btn-lg btn-outline-purple mt-auto" onclick="app.abrirCheckout('${p.ID_Plano}')">Assinar Agora</button>`;

        return `
        <div class="col-md-4">
            <div class="card h-100 text-center shadow-sm">
                <div class="card-header bg-purple text-white py-3">
                    <h4 class="my-0 fw-normal">${p.Nome}</h4>
                </div>
                <div class="card-body d-flex flex-column">
                    <h1 class="card-title pricing-card-title">R$ ${p.Preco}<small class="text-muted fw-light">/mês</small></h1>
                    <p class="mt-3 mb-4">${p.Descricao}</p>
                    ${btnHtml}
                </div>
            </div>
        </div>`;
    }).join('');
}

export function abrirCheckout(ID_Plano) {
    planoSelecionado = pSvc.buscarPorId(ID_Plano);
    if(!planoSelecionado) return;
    
    document.getElementById('checkout-plano-nome').innerText = planoSelecionado.Nome;
    document.getElementById('checkout-plano-preco').innerText = planoSelecionado.Preco;
    
    new bootstrap.Modal(document.getElementById('modal-checkout')).show();
}

export function processarPagamento() {
    if(!planoSelecionado) return;
    try {
        const u = app.getCurrentUser();
        
        // Remove assinaturas anteriores para que o usuário possua apenas a mais recente ativa
        const assinaturasFeitas = aSvc.buscarTodosPor('ID_Usuario', u.ID_Usuario);
        assinaturasFeitas.forEach(a => aSvc.excluirItem(a.ID_Assinatura));
        
        // Salva assinatura atual
        const ass = aSvc.salvar({
            ID_Usuario: u.ID_Usuario,
            ID_Plano: planoSelecionado.ID_Plano,
            DataFim: new Date(Date.now() + 30*24*60*60*1000).toISOString() // +30 dias
        });

        // Salva Pagamento
        const pag = pagSvc.salvar({
            ID_Assinatura: ass.ID_Assinatura,
            ValorPago: planoSelecionado.Preco,
            MetodoPagamento: 'Cartão de Crédito'
        });

        alert(`Pagamento do plano "${planoSelecionado.Nome}" (Transação: ${pag.Id_Transacao_Gateway}) concluído com sucesso e persistido no LocalStorage!`);
        bootstrap.Modal.getInstance(document.getElementById('modal-checkout')).hide();
        renderFinanceiro(); // Atualiza a UI grid
    } catch(e) {
        alert(e.message);
    }
}
