import { Injectable } from '@angular/core';

export interface Pessoa {
  id: number;
  nome: string;
  setor: string;
}

export interface ItemReciclavel {
  id: number;
  pessoa: string;
  setor: string;
  nome: string;
  categoria: string;
  quantidade: number;
  pesoKg: number;
  dataRegistro: string;
  concluido: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ResiduoService {
  private readonly CHAVE_ITENS = 'recicle_dados';
  private readonly CHAVE_PESSOAS = 'recicle_pessoas';

  private listaItens: ItemReciclavel[] = [];
  private listaPessoas: Pessoa[] = [];

  constructor() {
    // Etapa 1 da persistência: carrega pessoas e histórico de descartes ao abrir o app
    this.carregarDoNavegador();
  }

  private carregarDoNavegador(): void {
    const itensSalvos = localStorage.getItem(this.CHAVE_ITENS);
    if (itensSalvos) {
      this.listaItens = JSON.parse(itensSalvos);
    }

    const pessoasSalvas = localStorage.getItem(this.CHAVE_PESSOAS);
    if (pessoasSalvas) {
      this.listaPessoas = JSON.parse(pessoasSalvas);
    }
  }

  private salvarNoNavegador(): void {
    // Etapa 2 da persistência: converte as listas em JSON e salva no localStorage
    localStorage.setItem(this.CHAVE_ITENS, JSON.stringify(this.listaItens));
    localStorage.setItem(this.CHAVE_PESSOAS, JSON.stringify(this.listaPessoas));
  }

  getPessoas(): Pessoa[] {
    return this.listaPessoas;
  }

  cadastrarPessoa(nome: string, setor: string): Pessoa {
    const novaPessoa: Pessoa = {
      id: Date.now(),
      nome: nome.trim(),
      setor: setor.trim() || 'Geral'
    };
    this.listaPessoas.push(novaPessoa);
    this.salvarNoNavegador();
    return novaPessoa;
  }

  getItens(): ItemReciclavel[] {
    return this.listaItens;
  }

  getHistorico(): ItemReciclavel[] {
    return this.listaItens.filter(item => item.concluido);
  }

  adicionar(pessoa: string, setor: string, nome: string, categoria: string, quantidade: number, pesoKg: number): void {
    const agora = new Date().toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const novoItem: ItemReciclavel = {
      id: Date.now(),
      pessoa,
      setor,
      nome,
      categoria,
      quantidade,
      pesoKg,
      dataRegistro: agora,
      concluido: false
    };
    this.listaItens.push(novoItem);
    this.salvarNoNavegador();
  }

  alternarConclusao(id: number): void {
    const item = this.listaItens.find(i => i.id === id);
    if (item) {
      item.concluido = !item.concluido;
      this.salvarNoNavegador();
    }
  }

  remover(id: number): void {
    this.listaItens = this.listaItens.filter(i => i.id !== id);
    this.salvarNoNavegador();
  }
}