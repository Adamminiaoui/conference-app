import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';
import { Highlight } from '../../directives/highlight';
import { ConferenceDetails } from '../conference-details/conference-details';
import { ConferenceService } from '../../services/conference.service';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, UpperCasePipe, DatePipe, Highlight, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrls: ['../section.css', './conference-list.css'],
})
export class ConferenceList {
  private readonly conferenceService = inject(ConferenceService);

  readonly conferences = this.conferenceService.conferences;
  readonly searchTitle = signal('');
  readonly selectedId = signal<number | null>(null);

  readonly filteredConferences = computed(() => {
    const term = this.searchTitle().trim().toLowerCase();
    return this.conferences().filter((c) => c.title.toLowerCase().includes(term));
  });

  readonly selectedConference = computed(
    () => this.conferences().find((c) => c.id === this.selectedId()) ?? null,
  );

  placesRestantes(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }

  inscrire(c: Conference) {
    if (this.conferenceService.register(c.id)) {
      this.selectedId.set(null);
    }
  }

  showDetails(c: Conference) {
    this.selectedId.set(c.id);
  }

  clearSelection() {
    this.selectedId.set(null);
  }
}
