import { Curso } from '../model/Curso.mjs';

const KEY = 'coursesData';

export class CursoService {
  initData() {
    if (!localStorage.getItem(KEY)) {
        const initialCourses = [
            {
                id: 'c1',
                title: 'Desenvolvimento Web Avançado',
                desc: 'Aprenda do zero ao avançado com este bootcamp',
                progress: 45,
                alunos: 120,
                modules: [
                    { mTitle: 'Módulo 1: Fundamentos', lessons: ['Aula 1.1: HTML Semântico', 'Aula 1.2: Acessibilidade'] },
                    { mTitle: 'Módulo 2: Javascript Moderno', lessons: ['Aula 2.1: ES6+', 'Aula 2.2: Fetch API', 'Aula 2.3: Async Await'] }
                ]
            },
            {
                id: 'c2',
                title: 'UX/UI Design Moderno',
                desc: 'Crie interfaces deslumbrantes com Figma',
                progress: 10,
                alunos: 340,
                modules: [
                    { mTitle: 'Introdução ao UX', lessons: ['O que é UX?', 'Heurísticas'] }
                ]
            }
        ];
        localStorage.setItem(KEY, JSON.stringify(initialCourses));
    }
  }

  listar() {
    this.initData();
    const dados = localStorage.getItem(KEY);
    return dados ? JSON.parse(dados) : [];
  }

  buscarPorId(id) {
    return this.listar().find(c => c.id === id) ?? null;
  }

  salvar(dados) {
    const erros = Curso.validar(dados);
    if (erros.length) throw new Error(erros.join(' | '));
    const lista = this.listar();
    const curso = new Curso(dados);
    lista.push(curso);
    localStorage.setItem(KEY, JSON.stringify(lista));
    return curso;
  }

  atualizar(id, dados) {
    const erros = Curso.validar(dados);
    if (erros.length) throw new Error(erros.join(' | '));
    const lista = this.listar().map(c =>
      c.id === id ? { ...c, ...dados, id } : c
    );
    localStorage.setItem(KEY, JSON.stringify(lista));
  }

  excluir(id) {
    const lista = this.listar().filter(c => c.id !== id);
    localStorage.setItem(KEY, JSON.stringify(lista));
  }
}
