export class Trilha {
    constructor({ ID_Trilha=null, Titulo, Descricao, ID_Categoria }) {
        this.ID_Trilha = ID_Trilha ?? 'tri_' + crypto.randomUUID();
        this.Titulo = Titulo;
        this.Descricao = Descricao;
        this.ID_Categoria = ID_Categoria;
    }

    static validar(dados) {
        const erros = [];
        if (!dados.Titulo?.trim()) erros.push('Nome da trilha é obrigatório');
        return erros;
    }
}
