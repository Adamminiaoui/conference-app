import { Injectable, signal } from '@angular/core';
import { Conference } from '../models/conference';

@Injectable({ providedIn: 'root' })
export class ConferenceService {
  private readonly conferenceState = signal<Conference[]>([
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Les nouveautés d’Angular 21 : zoneless, signals et contrôle de flux natif.',
      date: new Date(2027, 10, 15),
      place: 'Tunis',
      maxParticipants: 100,
      nbParticipants: 75,
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur signal(), computed() et effect().',
      date: new Date(2027, 10, 30),
      place: 'Ariana',
      maxParticipants: 30,
      nbParticipants: 24,
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Tendances du développement web moderne.',
      date: new Date(2027, 10, 20),
      place: 'Sousse',
      maxParticipants: 50,
      nbParticipants: 50,
    },
  ]);

  readonly conferences = this.conferenceState.asReadonly();

  addConference(conference: Conference): boolean {
    if (this.conferenceState().some((c) => c.id === conference.id)) {
      return false;
    }

    this.conferenceState.update((conferences) => [...conferences, conference]);
    return true;
  }

  register(id: number): boolean {
    const conference = this.conferenceState().find((c) => c.id === id);
    if (!conference || conference.nbParticipants >= conference.maxParticipants) {
      return false;
    }

    this.conferenceState.update((conferences) =>
      conferences.map((c) => (c.id === id ? { ...c, nbParticipants: c.nbParticipants + 1 } : c)),
    );
    return true;
  }
}
