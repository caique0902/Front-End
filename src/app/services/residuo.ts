import { Injectable } from '@angular/core';

export interface ItemReciclavel {
  id: number;
  nome: string;
  categoria: string;
  quantidade: number;
  pesoKg: number;
  concluido: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ResiduoService {
  private readonly CHAVE_STORAGE = 'recicle_dados';
  private listaItens: ItemReciclavel[] = [];

  constructor() {
    // Quando o aplicativo abre pela primeira vez ou a página é atualizada,
    // chamamos esse método para recuperar os itens que já estavam guardados antes.
    this.carregarDoNavegador();
  }

  private carregarDoNavegador(): void {
    // Buscamos no localStorage do navegador o texto guardado na nossa chave
    const textoSalvo = localStorage.getItem(this.CHAVE_STORAGE);
    // Se tiver algum dado salvo, transformamos de volta de texto (JSON) para lista
    if (textoSalvo) {
      this.listaItens = JSON.parse(textoSalvo);
    }
  }

  private salvarNoNavegador(): void {
  // Como o localStorage só aceita texto, convertemos o array de itens para JSON
    const textoParaSalvar = JSON.stringify(this.listaItens);
  // Como o localStorage só aceita texto, convertemos o array de itens para JSON
    localStorage.setItem(this.CHAVE_STORAGE, textoParaSalvar);
  }

  getItens(): ItemReciclavel[] {
    return this.listaItens;
  }

  adicionar(nome: string, categoria: string, quantidade: number, pesoKg: number): void {
    const novoItem: ItemReciclavel = {
      id: Date.now(),
      nome,
      categoria,
      quantidade,
      pesoKg,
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