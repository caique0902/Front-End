import { Component, input, output } from '@angular/core';
import { ItemReciclavel } from '../../../services/residuo';

@Component({
  selector: 'app-item-card',
  standalone: true,
  template: `
    <div class="card" [class.concluido]="item().concluido">
      <div class="info">
        <strong>{{ item().quantidade }}x {{ item().nome }}</strong>
        <span>{{ item().categoria }} • {{ (item().quantidade * item().pesoKg).toFixed(2) }} kg no total</span>
      </div>
      <div class="botoes">
        <button type="button" (click)="aoConcluir.emit(item().id)">
          {{ item().concluido ? 'Desfazer' : 'Reciclar' }}
        </button>
        <button type="button" class="btn-excluir" (click)="aoRemover.emit(item().id)">
          Remover
        </button>
      </div>
    </div>
  `,
  styles: [`
    .card { display: flex; justify-content: space-between; align-items: center; padding: 12px; border: 1px solid #ccc; border-radius: 8px; margin-bottom: 8px; background: #fff; }
    .concluido { background: #e8f5e9; border-color: #4caf50; text-decoration: line-through; opacity: 0.8; }
    .info { display: flex; flex-direction: column; }
    .botoes { display: flex; gap: 8px; }
    button { cursor: pointer; padding: 6px 12px; border-radius: 4px; border: none; background: #2e7d32; color: white; }
    .btn-excluir { background: #c62828; }
  `]
})
export class ItemCardComponent {
  item = input.required<ItemReciclavel>();
  aoConcluir = output<number>();
  aoRemover = output<number>();
}