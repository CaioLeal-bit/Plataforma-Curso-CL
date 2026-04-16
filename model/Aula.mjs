export class Aula {
    constructor({ ID_Aula=null, ID_Modulo, Titulo, TipoConteudo, URL_Conteudo, DuracaoMinutos=0, Ordem }) {
        this.ID_Aula = ID_Aula ?? 'aul_' + crypto.randomUUID();
        this.ID_Modulo = ID_Modulo;
        this.Titulo = Titulo;
        this.TipoConteudo = TipoConteudo; // 'Vídeo', 'Texto', 'Quiz'
        this.URL_Conteudo = URL_Conteudo;
        this.DuracaoMinutos = DuracaoMinutos;
        this.Ordem = Ordem ?? 0;
    }

    static validar(dados) {
        const erros = [];
        if (!dados.Titulo?.trim()) erros.push('Título da aula é obrigatório');
        if (!dados.ID_Modulo) erros.push('A aula deve estar associada a um módulo');
        return erros;
    }
}
