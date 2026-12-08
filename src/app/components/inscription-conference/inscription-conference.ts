import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inscription-conference',
  imports: [RouterLink],
  templateUrl: './inscription-conference.html',
  styleUrl: '../section.css',
})
export class InscriptionConference {
  readonly id = input.required<string>();
}
