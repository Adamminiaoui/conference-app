import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ConferenceService } from '../../services/conference.service';

@Component({
  selector: 'app-add-conference',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './add-conference.html',
  styleUrl: './add-conference.css',
})
export class AddConference {
  private readonly conferenceService = inject(ConferenceService);

  readonly submitted = signal(false);
  readonly savedTitle = signal('');

  readonly addForm = new FormGroup({
    id: new FormControl<number | null>(null, Validators.required),
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)],
    }),
    date: new FormControl('', { nonNullable: true, validators: Validators.required }),
    place: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    maxParticipants: new FormControl<number | null>(null, Validators.required),
    nbParticipants: new FormControl(0, { nonNullable: true, validators: Validators.required }),
  });

  addConference(): void {
    this.submitted.set(true);
    this.savedTitle.set('');
    this.addForm.patchValue({
      title: this.addForm.controls.title.value.trim(),
      description: this.addForm.controls.description.value.trim(),
      place: this.addForm.controls.place.value.trim(),
    });
    this.addForm.markAllAsTouched();

    if (this.addForm.invalid) {
      return;
    }

    const value = this.addForm.getRawValue();
    const [year, month, day] = value.date.split('-').map(Number);
    const conference = {
      id: Number(value.id),
      title: value.title.trim(),
      description: value.description.trim(),
      date: new Date(year, month - 1, day),
      place: value.place.trim(),
      maxParticipants: Number(value.maxParticipants),
      nbParticipants: 0,
    };

    if (!this.conferenceService.addConference(conference)) {
      this.addForm.controls.id.setErrors({ duplicate: true });
      return;
    }

    console.log('Valeurs du formulaire de conférence :', value);
    this.savedTitle.set(conference.title);
    this.addForm.reset({
      id: null,
      title: '',
      description: '',
      date: '',
      place: '',
      maxParticipants: null,
      nbParticipants: 0,
    });
    this.submitted.set(false);
  }
}
