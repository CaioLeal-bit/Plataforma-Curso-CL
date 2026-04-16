export class Curso {
  constructor({ id = null, title, desc = '', progress = 0, alunos = 0, modules = [] }) {
    this.id = id ?? 'c_' + crypto.randomUUID();
    this.title = title;
    this.desc = desc;
    this.progress = progress;
    this.alunos = alunos;
    this.modules = modules;
  }

  static validar(dados) {
    const erros = [];
    if (!dados.title?.trim()) erros.push('Nome do curso é obrigatório');
    return erros;
  }
}
