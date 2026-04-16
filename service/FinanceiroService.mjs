import { GenericService } from './GenericService.mjs';
import { Plano } from '../model/Plano.mjs';
import { Assinatura } from '../model/Assinatura.mjs';
import { Pagamento } from '../model/Pagamento.mjs';

export class PlanoService extends GenericService {
    constructor() { super('lab03_planos'); }
    salvar(dados) { return super.salvarItem(new Plano(dados)); }
}

export class AssinaturaService extends GenericService {
    constructor() { super('lab03_assinaturas'); }
    salvar(dados) { return super.salvarItem(new Assinatura(dados)); }
}

export class PagamentoService extends GenericService {
    constructor() { super('lab03_pagamentos'); }
    salvar(dados) { return super.salvarItem(new Pagamento(dados)); }
}
