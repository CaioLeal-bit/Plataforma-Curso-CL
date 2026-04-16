export class Curso {
    constructor({ ID_Curso=null, Titulo, Descricao, ID_Instrutor, ID_Categoria, Nivel, DataPublicacao=null, TotalAulas=0, TotalHoras=0 }) {
        this.ID_Curso = ID_Curso ?? 'cur_' + crypto.randomUUID();
        this.Titulo = Titulo;
        this.Descricao = Descricao;
        this.ID_Instrutor = ID_Instrutor;
        this.ID_Categoria = ID_Categoria;
        this.Nivel = Nivel; // Iniciante, Intermediário, Avançado
        this.DataPublicacao = DataPublicacao ?? new Date().toISOString();
        this.TotalAulas = TotalAulas;
        this.TotalHoras = TotalHoras;
    }

    static validar(dados) {
        const erros = [];
        if (!dados.Titulo?.trim()) erros.push('Título do curso é obrigatório');
        if (!dados.ID_Categoria) erros.push('O curso precisa estar em uma categoria');
        return erros;
    }
}
