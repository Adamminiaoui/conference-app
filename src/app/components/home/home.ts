import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  template: `
    <section class="section">
      <div class="icon">🏠</div>
      <div class="content">
        <h2>Accueil</h2>
        <p>Bienvenue sur Conference App. Choisissez une rubrique dans la barre de navigation.</p>
      </div>
    </section>
  `,
  styleUrl: '../section.css',
})
export class Home {}
