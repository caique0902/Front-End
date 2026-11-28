export class PontosColeta {}
import { Component } from '@angular/core';

@Component({
  selector: 'app-pontos-coleta',
  standalone: true,
  template: `
    <h2>Pontos de Coleta Sustentável</h2>
    <p>Confira onde descartar corretamente seus materiais recicláveis:</p>

    <div class="ponto">
      <h3>Pátio Central da Faculdade</h3>
      <p><strong>Aceita:</strong> Papel, Plástico, Metal e Vidro.</p>
      <p><strong>Horário:</strong> Segunda a Sexta, 07h às 22h.</p>
    </div>

    <div class="ponto">
      <h3>Biblioteca / Bloco Administrativo</h3>
      <p><strong>Aceita:</strong> Pilhas, baterias e pequenos eletrônicos.</p>
      <p><strong>Horário:</strong> Segunda a Sexta, 08h às 21h.</p>
    </div>

    <div class="ponto">
      <h3>Ecoponto Municipal</h3>
      <p><strong>Aceita:</strong> Eletrônicos de grande porte, óleo de cozinha e recicláveis em geral.</p>
    </div>
  `,
  styles: [`
    .ponto { border: 1px solid #ddd; padding: 14px; border-radius: 8px; margin-bottom: 12px; background: #fafafa; }
    h3 { margin: 0 0 8px 0; color: #2e7d32; }
    p { margin: 4px 0; }
  `]
})
export class PontosColetaComponent {}

