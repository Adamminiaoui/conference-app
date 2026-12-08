import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin',
  imports: [RouterLink, RouterOutlet],
  template: `
    <section class="section">
      <div class="icon">⚙️</div>
      <div class="content">
        <h2>Administration</h2>
        <p>Espace d'administration des conférences.</p>
        <a class="admin-action" routerLink="/admin/add-conference">Ajouter une conférence</a>
        <router-outlet />
      </div>
    </section>
  `,
  styleUrls: ['../section.css', './admin.css'],
})
export class Admin {}
