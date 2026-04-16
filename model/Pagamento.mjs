export class Pagamento {
    constructor({ ID_Pagamento=null, ID_Assinatura, ValorPago, DataPagamento=null, MetodoPagamento, Id_Transacao_Gateway=null }) {
        this.ID_Pagamento = ID_Pagamento ?? 'pag_' + crypto.randomUUID();
        this.ID_Assinatura = ID_Assinatura;
        this.ValorPago = ValorPago;
        this.DataPagamento = DataPagamento ?? new Date().toISOString();
        this.MetodoPagamento = MetodoPagamento;
        this.Id_Transacao_Gateway = Id_Transacao_Gateway ?? 'tx_' + Date.now();
    }
}
