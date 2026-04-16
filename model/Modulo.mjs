export class Modulo {
    constructor({ ID_Modulo=null, ID_Curso, Titulo, Ordem }) {
        this.ID_Modulo = ID_Modulo ?? 'mod_' + crypto.randomUUID();
        this.ID_Curso = ID_Curso;
        this.Titulo = Titulo;
        this.Ordem = Ordem ?? 0;
    }

    static validar(dados) {
        const erros = [];
        if (!dados.Titulo?.trim()) erros.push('Título do módulo é obrigatório');
        if (!dados.ID_Curso) erros.push('O módulo deve pertencer a um curso');
        return erros;
    }
}
