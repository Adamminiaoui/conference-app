import { Component } from '@angular/core';

@Component({
  selector: 'app-admin',
  template: `
    <section class="section">
      <div class="icon">⚙️</div>
      <div class="content">
        <h2>Administration</h2>
        <p>Espace d'administration des conférences.</p>
      </div>
    </section>
  `,
  styleUrl: '../section.css',
})
export class Admin {}
