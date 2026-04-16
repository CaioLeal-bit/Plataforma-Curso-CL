import { Trilha } from '../model/Trilha.mjs';

const KEY = 'trilhasData';

export class TrilhaService {
  listar() {
    const dados = localStorage.getItem(KEY);
    return dados ? JSON.parse(dados) : [];
  }

  salvar(dados) {
    const erros = Trilha.validar(dados);
    if (erros.length) throw new Error(erros.join(' | '));
    const lista = this.listar();
    const trilha = new Trilha(dados);
    lista.push(trilha);
    localStorage.setItem(KEY, JSON.stringify(lista));
    return trilha;
  }

  excluir(id) {
    const lista = this.listar().filter(t => t.id !== id);
    localStorage.setItem(KEY, JSON.stringify(lista));
  }
}
