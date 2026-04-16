export class ProgressoAula {
    constructor({ ID_Usuario, ID_Aula, DataConclusao=null, Status='Não Iniciado' }) {
        this.ID_Usuario = ID_Usuario;
        this.ID_Aula = ID_Aula;
        this.DataConclusao = DataConclusao;
        this.Status = Status; // 'Concluído', 'Em Andamento', 'Não Iniciado'
    }

    // Chave composta seria tratada via service: ID_Usuario + ID_Aula
}
