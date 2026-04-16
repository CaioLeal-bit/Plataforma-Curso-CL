export class Certificado {
    constructor({ ID_Certificado=null, ID_Usuario, ID_Curso, ID_Trilha=null, CodigoVerificacao=null, DataEmissao=null }) {
        this.ID_Certificado = ID_Certificado ?? 'cert_' + crypto.randomUUID();
        this.ID_Usuario = ID_Usuario;
        this.ID_Curso = ID_Curso;
        this.ID_Trilha = ID_Trilha;
        this.CodigoVerificacao = CodigoVerificacao ?? crypto.randomUUID().substring(0,8).toUpperCase();
        this.DataEmissao = DataEmissao ?? new Date().toISOString();
    }
}
