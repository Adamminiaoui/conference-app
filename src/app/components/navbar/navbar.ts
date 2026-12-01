import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  readonly items = [
    { label: 'Accueil', path: '/' },
    { label: 'Profil', path: '/profil' },
    { label: 'Conférences', path: '/conferences' },
    { label: 'Amis', path: '/amis' },
    { label: 'Notifications', path: '/notifications' },
    { label: 'Admin', path: '/admin' },
  ];
}
