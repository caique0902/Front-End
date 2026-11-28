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
  // Nomes das chaves usadas para identificar e separar os nossos dados dentro do navegador
  private readonly CHAVE_ITENS = 'recicle_dados';
  private readonly CHAVE_PESSOAS = 'recicle_pessoas';

  // Listas que guardam os itens de descarte e as pessoas cadastradas enquanto o site está aberto
  private listaItens: ItemReciclavel[] = [];
  private listaPessoas: Pessoa[] = [];

  constructor() {
    // Assim que a aplicação abre ou o usuário atualiza a página (F5),
    // o construtor chama esse método para puxar tudo o que já estava salvo antes.
    this.carregarDoNavegador();
  }

  // ETAPA 1 DA PERSISTÊNCIA: Como os dados são carregados quando a aplicação abre
  private carregarDoNavegador(): void {
    // 1. Buscamos no localStorage o texto dos itens usando a chave 'recicle_dados'
    const itensSalvos = localStorage.getItem(this.CHAVE_ITENS);
    // Se existir algum registro salvo, usamos o JSON.parse para transformar o texto de volta em lista
    if (itensSalvos) {
      this.listaItens = JSON.parse(itensSalvos);
    }

    // 2. Fazemos o mesmo processo para recuperar os participantes cadastrados na chave 'recicle_pessoas'
    const pessoasSalvas = localStorage.getItem(this.CHAVE_PESSOAS);
    if (pessoasSalvas) {
      this.listaPessoas = JSON.parse(pessoasSalvas);
    }
  }

  // ETAPA 2 DA PERSISTÊNCIA: Como os dados são salvos sempre que algo muda
  private salvarNoNavegador(): void {
    // Como o localStorage do navegador só consegue guardar texto (string),
    // usamos o JSON.stringify para converter nossas listas de objetos em texto JSON.
    const textoItens = JSON.stringify(this.listaItens);
    const textoPessoas = JSON.stringify(this.listaPessoas);

    // Gravamos os textos atualizados no navegador. Esse método é chamado toda vez
    // que cadastramos uma pessoa ou adicionamos, concluímos ou removemos um item.
    localStorage.setItem(this.CHAVE_ITENS, textoItens);
    localStorage.setItem(this.CHAVE_PESSOAS, textoPessoas);
  }

  // --- MÉTODOS DE PESSOAS ---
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
    this.salvarNoNavegador(); // Salva imediatamente a nova pessoa no localStorage
    return novaPessoa;
  }

  // --- MÉTODOS DE RESÍDUOS E HISTÓRICO ---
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
    this.salvarNoNavegador(); // Atualiza o localStorage com o novo item adicionado
  }

  alternarConclusao(id: number): void {
    const item = this.listaItens.find(i => i.id === id);
    if (item) {
      item.concluido = !item.concluido;
      this.salvarNoNavegador(); // Atualiza o localStorage quando o item é marcado/desmarcado
    }
  }

  remover(id: number): void {
    this.listaItens = this.listaItens.filter(i => i.id !== id);
    this.salvarNoNavegador(); // Atualiza o localStorage sem o item excluído
  }
}