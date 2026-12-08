import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Profile } from './components/profile/profile';
import { ConferenceList } from './components/conference-list/conference-list';
import { Friends } from './components/friends/friends';
import { Notifications } from './components/notifications/notifications';
import { Admin } from './components/admin/admin';
import { NotFound } from './components/not-found/not-found';
import { InscriptionConference } from './components/inscription-conference/inscription-conference';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full', title: 'Accueil | Conference App' },
  { path: 'profil', component: Profile, title: 'Profil | Conference App' },
  {
    path: 'conferences',
    component: ConferenceList,
    title: 'Conférences | Conference App',
    children: [
      {
        path: 'inscription/:id',
        component: InscriptionConference,
        title: 'Inscription | Conference App',
      },
    ],
  },
  { path: 'amis', component: Friends, title: 'Amis | Conference App' },
  { path: 'notifications', component: Notifications, title: 'Notifications | Conference App' },
  {
    path: 'admin',
    component: Admin,
    title: 'Admin | Conference App',
    children: [
      {
        path: 'add-conference',
        loadComponent: () =>
          import('./components/add-conference/add-conference').then((m) => m.AddConference),
        title: 'Ajouter une conférence | Conference App',
      },
    ],
  },
  { path: '**', component: NotFound, title: 'Page introuvable | Conference App' },
];
