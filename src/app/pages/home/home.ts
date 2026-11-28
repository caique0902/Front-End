import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ResiduoService, ItemReciclavel, Pessoa } from '../../services/residuo';
import { ItemCardComponent } from '../../components/item/card/card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, ItemCardComponent],
  template: `
    <section class="painel-impacto">
      <h3>Seu Impacto Ambiental</h3>
      <p>Peso reciclado: <strong>{{ calcularPesoTotal().toFixed(2) }} kg</strong></p>
      <p>CO₂ evitado na atmosfera: <strong>{{ (calcularPesoTotal() * 1.5).toFixed(2) }} kg</strong></p>
    </section>

    <!-- ETAPA 1: CADASTRO DE PESSOA -->
    <section class="bloco-cadastro">
      <h4>1. Cadastro de Participante</h4>
      <form (ngSubmit)="salvarPessoa()" class="linha-form">
        <input [(ngModel)]="novoNomePessoa" name="novoNomePessoa" placeholder="Seu nome completo" required />
        <input [(ngModel)]="novoSetorPessoa" name="novoSetorPessoa" placeholder="Curso ou Setor (Ex: ADS)" required />
        <button type="submit" class="btn-secundario">Cadastrar Pessoa</button>
      </form>
    </section>

    <!-- ETAPA 2: ADICIONAR DESCARTE -->
    <section class="bloco-descarte">
      <h4>2. Registrar Descarte</h4>
      <form (ngSubmit)="salvarItem()" class="formulario">
        <div class="linha-form">
          <select [(ngModel)]="pessoaSelecionadaId" name="pessoaSelecionadaId" required>
            <option [ngValue]="null" disabled>-- Selecione a pessoa cadastrada --</option>
            @for (p of pessoas; track p.id) {
              <option [ngValue]="p.id">{{ p.nome }} ({{ p.setor }})</option>
            }
          </select>
        </div>

        <div class="linha-form">
          <input [(ngModel)]="nome" name="nome" placeholder="Item (Ex: Garrafa PET)" required />
          
          <select [(ngModel)]="categoria" name="categoria">
            <option value="Plástico">Plástico</option>
            <option value="Papel">Papel / Papelão</option>
            <option value="Metal">Metal / Alumínio</option>
            <option value="Vidro">Vidro</option>
            <option value="Eletrônico">Lixo Eletrônico</option>
          </select>

          <input type="number" [(ngModel)]="quantidade" name="quantidade" min="1" placeholder="Qtd" title="Quantidade" required />
          <input type="number" [(ngModel)]="peso" name="peso" step="0.1" min="0.1" placeholder="Peso (kg)" title="Peso unitário (kg)" required />
          
          <button type="submit" [disabled]="pessoas.length === 0">Adicionar Item</button>
        </div>
      </form>
    </section>

    <!-- LISTA DE ITENS -->
    <h4>3. Lista de Descartes</h4>
    <div class="lista">
      @for (item of itens; track item.id) {
        <app-item-card 
          [item]="item" 
          (aoConcluir)="concluir($event)" 
          (aoRemover)="excluir($event)" />
      } @empty {
        <p class="vazio">Cadastre uma pessoa acima e registre o primeiro resíduo para reciclar!</p>
      }
    </div>

    <!-- HISTÓRICO DE DESCARTES CONCLUÍDOS -->
    <section class="bloco-historico">
      <h4>📜 Histórico de Descartes Realizados ({{ historico.length }})</h4>
      @for (h of historico; track h.id) {
        <div class="item-historico">
          <span>✅ <strong>{{ h.quantidade }}x {{ h.nome }}</strong> ({{ h.categoria }} - {{ (h.quantidade * h.pesoKg).toFixed(2) }} kg)</span>
          <small>Por {{ h.pessoa }} ({{ h.setor }}) em {{ h.dataRegistro }}</small>
        </div>
      } @empty {
        <p class="vazio-historico">Nenhum descarte concluído ainda. Clique em "Reciclar" em um item acima para registrar no histórico.</p>
      }
    </section>
  `,
  styles: [`
    .painel-impacto { background: #e8f5e9; padding: 16px; border-radius: 8px; margin-bottom: 16px; border-left: 5px solid #2e7d32; }
    .bloco-cadastro, .bloco-descarte { background: #f9f9f9; padding: 14px; border-radius: 8px; border: 1px solid #e0e0e0; margin-bottom: 16px; }
    h4 { margin: 0 0 10px 0; color: #1b5e20; }
    .formulario { display: flex; flex-direction: column; gap: 10px; }
    .linha-form { display: flex; gap: 8px; flex-wrap: wrap; }
    input, select { padding: 8px; border: 1px solid #ccc; border-radius: 4px; flex: 1; min-width: 100px; }
    button { padding: 8px 16px; background: #1b5e20; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; }
    button:disabled { background: #9e9e9e; cursor: not-allowed; }
    .btn-secundario { background: #2e7d32; }
    .vazio { text-align: center; color: #666; margin: 16px 0; }
    .bloco-historico { margin-top: 24px; padding: 14px; background: #f1f8e9; border-radius: 8px; border: 1px solid #c5e1a5; }
    .item-historico { display: flex; flex-direction: column; padding: 8px 0; border-bottom: 1px solid #dcedc8; font-size: 0.92rem; }
    .item-historico:last-child { border-bottom: none; }
    .item-historico small { color: #555; font-size: 0.8rem; }
    .vazio-historico { color: #666; font-size: 0.9rem; margin: 0; }
  `]
})
export class HomeComponent {
  private residuoService = inject(ResiduoService);
  
  pessoas: Pessoa[] = this.residuoService.getPessoas();
  itens: ItemReciclavel[] = this.residuoService.getItens();

  novoNomePessoa = '';
  novoSetorPessoa = '';
  pessoaSelecionadaId: number | null = this.pessoas.length > 0 ? this.pessoas[0].id : null;

  nome = '';
  categoria = 'Plástico';
  quantidade = 1;
  peso = 0.5;

  get historico(): ItemReciclavel[] {
    return this.residuoService.getHistorico();
  }

  salvarPessoa(): void {
    if (!this.novoNomePessoa.trim()) return;
    
    const criada = this.residuoService.cadastrarPessoa(this.novoNomePessoa, this.novoSetorPessoa);
    this.pessoas = this.residuoService.getPessoas();
    
    this.pessoaSelecionadaId = criada.id;
    this.novoNomePessoa = '';
    this.novoSetorPessoa = '';
  }

  salvarItem(): void {
    const pessoaEncontrada = this.pessoas.find(p => p.id === this.pessoaSelecionadaId);
    if (!pessoaEncontrada || !this.nome.trim() || this.quantidade < 1) return;
    
    this.residuoService.adicionar(
      pessoaEncontrada.nome,
      pessoaEncontrada.setor,
      this.nome,
      this.categoria,
      this.quantidade,
      this.peso
    );
    
    this.nome = '';
    this.quantidade = 1;
    this.itens = this.residuoService.getItens();
  }

  concluir(id: number): void {
    this.residuoService.alternarConclusao(id);
  }

  excluir(id: number): void {
    this.residuoService.remover(id);
    this.itens = this.residuoService.getItens();
  }

  calcularPesoTotal(): number {
    return this.itens
      .filter(item => item.concluido)
      .reduce((total, item) => total + (item.quantidade * item.pesoKg), 0);
  }
}