export class Usuario {
    constructor({ ID_Usuario=null, NomeCompleto, Email, SenhaHash, DataCadastro=null, Perfil='aluno' }) {
        this.ID_Usuario = ID_Usuario ?? 'u_' + crypto.randomUUID();
        this.NomeCompleto = NomeCompleto;
        this.Email = Email;
        this.SenhaHash = SenhaHash;
        this.DataCadastro = DataCadastro ?? new Date().toISOString();
        this.Perfil = Perfil; // 'admin' ou 'aluno'
    }

    static validar(dados) {
        const erros = [];
        if (!dados.NomeCompleto?.trim()) erros.push('Nome Completo é obrigatório');
        if (!dados.Email?.trim() || !dados.Email.includes('@')) erros.push('E-mail inválido');
        if (!dados.SenhaHash?.trim()) erros.push('Senha é obrigatória');
        return erros;
    }
}
