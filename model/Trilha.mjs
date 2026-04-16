export class Trilha {
  constructor({ id = null, nome, cursos = '' }) {
    this.id = id ?? 't_' + crypto.randomUUID();
    this.nome = nome;
    this.cursos = cursos;
  }

  static validar(dados) {
    const erros = [];
    if (!dados.nome?.trim()) erros.push('Nome da trilha é obrigatória');
    return erros;
  }
}
