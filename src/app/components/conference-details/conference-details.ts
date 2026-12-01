import { DatePipe, NgClass } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-conference-details',
  imports: [DatePipe, NgClass],
  templateUrl: './conference-details.html',
  styleUrls: ['../section.css', './conference-details.css'],
})
export class ConferenceDetails {
  conference = input<Conference | null>(null);
  register = output<Conference>();
  close = output<void>();

  placesRestantes(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }

  buttonClass(c: Conference) {
    const remaining = this.placesRestantes(c);
    return {
      'btn-green': remaining >= 10,
      'btn-orange': remaining > 0 && remaining < 10,
      'btn-red': remaining <= 0,
    };
  }
}
