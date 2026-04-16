import { GenericService } from './GenericService.mjs';
import { Usuario } from '../model/Usuario.mjs';

export class UsuarioService extends GenericService {
    constructor() {
        super('lab03_usuarios');
    }

    salvar(dados) {
        const erros = Usuario.validar(dados);
        if (erros.length) throw new Error(erros.join(' | '));
        
        // Verifica email duplicado
        if (this.buscarTodosPor('Email', dados.Email).length > 0) {
            throw new Error('E-mail já está em uso.');
        }

        const usuario = new Usuario(dados);
        return super.salvarItem(usuario);
    }

    autenticar(email, senha) {
        const usuario = this.listar().find(u => u.Email === email && u.SenhaHash === senha);
        if(!usuario) throw new Error('Credenciais inválidas.');
        return usuario;
    }
    
    // Método para o admin
    getAdmin() {
        let admin = this.listar().find(u => u.Perfil === 'admin');
        if(!admin) {
            admin = this.salvar({ NomeCompleto: 'Administrador', Email: 'admin@admin.com', SenhaHash: 'admin', Perfil: 'admin' });
        }
        return admin;
    }
}
