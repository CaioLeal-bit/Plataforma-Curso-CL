export class Assinatura {
    constructor({ ID_Assinatura=null, ID_Usuario, ID_Plano, DataInicio=null, DataFim=null }) {
        this.ID_Assinatura = ID_Assinatura ?? 'ass_' + crypto.randomUUID();
        this.ID_Usuario = ID_Usuario;
        this.ID_Plano = ID_Plano;
        this.DataInicio = DataInicio ?? new Date().toISOString();
        this.DataFim = DataFim;
    }
}
