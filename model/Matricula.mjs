export class Matricula {
    constructor({ ID_Matricula=null, ID_Usuario, ID_Curso, DataMatricula=null, DataConclusao=null }) {
        this.ID_Matricula = ID_Matricula ?? 'mat_' + crypto.randomUUID();
        this.ID_Usuario = ID_Usuario;
        this.ID_Curso = ID_Curso;
        this.DataMatricula = DataMatricula ?? new Date().toISOString();
        this.DataConclusao = DataConclusao;
    }

    static validar(dados) {
        const erros = [];
        if (!dados.ID_Usuario || !dados.ID_Curso) erros.push('Usuário e Curso são obrigatórios para matrícula');
        return erros;
    }
}
