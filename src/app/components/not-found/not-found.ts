import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="section error">
      <div class="icon">⚠️</div>
      <div class="content">
        <h2>Erreur 404 : page introuvable</h2>
        <p>La page demandée n'existe pas.</p>
        <a routerLink="/">Retour à l'accueil</a>
      </div>
    </section>
  `,
  styleUrls: ['../section.css', './not-found.css'],
})
export class NotFound {}
