export class GenericService {
    constructor(key) {
        this.key = key;
    }

    listar() {
        const dados = localStorage.getItem(this.key);
        return dados ? JSON.parse(dados) : [];
    }

    buscarPorId(id) {
        return this.listar().find(item => Object.values(item)[0] === id) ?? null;
    }

    buscarTodosPor(prop, value) {
        return this.listar().filter(item => item[prop] === value);
    }

    salvarItem(item) {
        const lista = this.listar();
        lista.push(item);
        localStorage.setItem(this.key, JSON.stringify(lista));
        return item;
    }

    atualizarItem(id, novosDados) {
        const lista = this.listar();
        const index = lista.findIndex(item => Object.values(item)[0] === id);
        if (index !== -1) {
            lista[index] = { ...lista[index], ...novosDados };
            localStorage.setItem(this.key, JSON.stringify(lista));
        }
    }

    excluirItem(id) {
        const lista = this.listar().filter(item => Object.values(item)[0] !== id);
        localStorage.setItem(this.key, JSON.stringify(lista));
    }
}
