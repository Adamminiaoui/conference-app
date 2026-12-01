import { TestBed } from '@angular/core/testing';
import { ConferenceService } from './conference.service';

describe('ConferenceService', () => {
  it('updates the shared list when a place is reserved', () => {
    const service = TestBed.inject(ConferenceService);

    expect(service.conferences().find((c) => c.id === 1)?.nbParticipants).toBe(75);
    expect(service.register(1)).toBe(true);
    expect(service.conferences().find((c) => c.id === 1)?.nbParticipants).toBe(76);
  });

  it('does not register a participant when the conference is full', () => {
    const service = TestBed.inject(ConferenceService);

    expect(service.register(3)).toBe(false);
    expect(service.conferences().find((c) => c.id === 3)?.nbParticipants).toBe(50);
  });
});
