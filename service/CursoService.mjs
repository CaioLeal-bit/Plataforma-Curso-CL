import { GenericService } from './GenericService.mjs';
import { Categoria } from '../model/Categoria.mjs';
import { Curso } from '../model/Curso.mjs';
import { Modulo } from '../model/Modulo.mjs';
import { Aula } from '../model/Aula.mjs';

export class CategoriaService extends GenericService {
    constructor() { super('lab03_categorias'); }
    salvar(dados) {
        const erros = Categoria.validar(dados);
        if (erros.length) throw new Error(erros.join(' | '));
        return super.salvarItem(new Categoria(dados));
    }
}

export class CursoService extends GenericService {
    constructor() { super('lab03_cursos'); }
    salvar(dados) {
        const erros = Curso.validar(dados);
        if (erros.length) throw new Error(erros.join(' | '));
        return super.salvarItem(new Curso(dados));
    }
}

export class ModuloService extends GenericService {
    constructor() { super('lab03_modulos'); }
    salvar(dados) {
        const erros = Modulo.validar(dados);
        if (erros.length) throw new Error(erros.join(' | '));
        return super.salvarItem(new Modulo(dados));
    }
}

export class AulaService extends GenericService {
    constructor() { super('lab03_aulas'); }
    salvar(dados) {
        const erros = Aula.validar(dados);
        if (erros.length) throw new Error(erros.join(' | '));
        return super.salvarItem(new Aula(dados));
    }
}
