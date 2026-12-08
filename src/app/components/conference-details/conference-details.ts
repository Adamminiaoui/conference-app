import { DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-conference-details',
  imports: [DatePipe, RouterLink],
  templateUrl: './conference-details.html',
  styleUrls: ['../section.css', './conference-details.css'],
})
export class ConferenceDetails {
  conference = input<Conference | null>(null);
  close = output<void>();

  placesRestantes(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }
}
