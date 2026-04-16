import { GenericService } from './GenericService.mjs';
import { Matricula } from '../model/Matricula.mjs';
import { ProgressoAula } from '../model/ProgressoAula.mjs';
import { Certificado } from '../model/Certificado.mjs';

export class MatriculaService extends GenericService {
    constructor() { super('lab03_matriculas'); }
    salvar(dados) {
        const erros = Matricula.validar(dados);
        if(erros.length) throw new Error(erros.join(' | '));
        // Impede matricula duplicada
        if(this.listar().find(m => m.ID_Usuario === dados.ID_Usuario && m.ID_Curso === dados.ID_Curso)) {
            throw new Error('Usuário já matriculado neste curso.');
        }
        return super.salvarItem(new Matricula(dados));
    }
}

export class ProgressoService extends GenericService {
    constructor() { super('lab03_progresso'); }
    marcarConcluido(ID_Usuario, ID_Aula) {
        let progressoList = this.listar();
        let existing = progressoList.find(p => p.ID_Usuario === ID_Usuario && p.ID_Aula === ID_Aula);
        
        if(!existing) {
            existing = new ProgressoAula({ ID_Usuario, ID_Aula, Status: 'Concluído', DataConclusao: new Date().toISOString() });
            super.salvarItem(existing);
        } else {
            existing.Status = 'Concluído';
            existing.DataConclusao = new Date().toISOString();
            super.atualizarItem(existing.ID_Usuario + existing.ID_Aula, existing); // Hacky ID
        }
        return existing;
    }
    
    obterAulasConcluidasDoCurso(ID_Usuario, aulasDoCursoIDs) {
        const progressoUsuario = this.buscarTodosPor('ID_Usuario', ID_Usuario);
        return progressoUsuario.filter(p => aulasDoCursoIDs.includes(p.ID_Aula) && p.Status === 'Concluído');
    }
}

export class CertificadoService extends GenericService {
    constructor() { super('lab03_certificados'); }
    salvar(dados) {
        return super.salvarItem(new Certificado(dados));
    }
    temCertificado(ID_Usuario, ID_Curso) {
        return this.listar().find(c => c.ID_Usuario === ID_Usuario && c.ID_Curso === ID_Curso);
    }
}
