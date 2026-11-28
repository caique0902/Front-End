import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ResiduoService, ItemReciclavel } from '../../services/residuo';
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

    <form (ngSubmit)="salvarItem()" class="formulario">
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
      
      <button type="submit">Adicionar</button>
    </form>

    <div class="lista">
      @for (item of itens; track item.id) {
        <app-item-card 
          [item]="item" 
          (aoConcluir)="concluir($event)" 
          (aoRemover)="excluir($event)" />
      } @empty {
        <p class="vazio">Nenhum item registrado ainda. Adicione seu primeiro resíduo acima!</p>
      }
    </div>
  `,
  styles: [`
    .painel-impacto { background: #e8f5e9; padding: 16px; border-radius: 8px; margin-bottom: 20px; border-left: 5px solid #2e7d32; }
    .formulario { display: flex; gap: 8px; margin-bottom: 20px; flex-wrap: wrap; }
    input, select { padding: 8px; border: 1px solid #ccc; border-radius: 4px; flex: 1; min-width: 90px; }
    button { padding: 8px 16px; background: #1b5e20; color: white; border: none; border-radius: 4px; cursor: pointer; }
    .vazio { text-align: center; color: #666; margin-top: 20px; }
  `]
})
export class HomeComponent {
  private residuoService = inject(ResiduoService);
  itens: ItemReciclavel[] = this.residuoService.getItens();

  nome = '';
  categoria = 'Plástico';
  quantidade = 1;
  peso = 0.5;

  salvarItem(): void {
    if (!this.nome.trim() || this.quantidade < 1) return;
    this.residuoService.adicionar(this.nome, this.categoria, this.quantidade, this.peso);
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