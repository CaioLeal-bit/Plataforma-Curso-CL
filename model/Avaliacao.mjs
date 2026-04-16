export class Avaliacao {
    constructor({ ID_Avaliacao=null, ID_Usuario, ID_Curso, Nota, Comentario='', DataAvaliacao=null }) {
        this.ID_Avaliacao = ID_Avaliacao ?? 'ava_' + crypto.randomUUID();
        this.ID_Usuario = ID_Usuario;
        this.ID_Curso = ID_Curso;
        this.Nota = Nota;
        this.Comentario = Comentario;
        this.DataAvaliacao = DataAvaliacao ?? new Date().toISOString();
    }
}
