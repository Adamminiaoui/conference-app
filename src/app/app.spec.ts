import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { ConferenceService } from './services/conference.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes, withComponentInputBinding())],
    }).compileComponents();
  });

  async function createAppAt(path = '/') {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl(path);
    await fixture.whenStable();
    fixture.detectChanges();
    return fixture;
  }

  it('should create the app', async () => {
    const fixture = await createAppAt();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the header title', async () => {
    const fixture = await createAppAt();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Conference App');
  });

  it('shows only the selected navbar page while keeping the footer visible', async () => {
    const fixture = await createAppAt();
    const page = fixture.nativeElement as HTMLElement;
    const router = TestBed.inject(Router);

    expect(page.querySelector('main')?.textContent).toContain('Bienvenue sur Conference App');
    expect(page.querySelector('main')?.textContent).not.toContain('Profil utilisateur');

    const destinations = [
      ['Profil', '/profil', 'Profil utilisateur'],
      ['Conférences', '/conferences', 'Liste des conférences à venir'],
      ['Amis', '/amis', 'Liste des amis'],
      ['Notifications', '/notifications', 'Zone de notifications'],
      ['Admin', '/admin', 'Administration'],
    ];

    for (const [label, path, heading] of destinations) {
      const link = Array.from(page.querySelectorAll('.navbar a')).find(
        (a) => a.textContent?.trim() === label,
      ) as HTMLAnchorElement;
      link.click();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(router.url).toBe(path);
      expect(page.querySelector('main')?.textContent).toContain(heading);
      expect(page.querySelectorAll('main .section').length).toBe(path === '/conferences' ? 2 : 1);
      expect(link.getAttribute('aria-current')).toBe('page');
      expect(page.querySelector('footer')?.textContent).toContain('Conference App');
    }
  });

  it('shows the error page for an unknown URL', async () => {
    const fixture = await createAppAt('/page-inconnue');
    const page = fixture.nativeElement as HTMLElement;
    const router = TestBed.inject(Router);

    expect(router.url).toBe('/page-inconnue');
    expect(page.querySelector('main')?.textContent).toContain('Erreur 404 : page introuvable');
    expect(page.querySelector('main')?.textContent).not.toContain('Bienvenue sur Conference App');
    expect(page.querySelector('footer')).not.toBeNull();

    (page.querySelector('.error a') as HTMLAnchorElement).click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(router.url).toBe('/');
    expect(page.querySelector('main')?.textContent).toContain('Bienvenue sur Conference App');
  });

  it('should render the conference cards in uppercase', async () => {
    const fixture = await createAppAt('/conferences');
    const compiled = fixture.nativeElement as HTMLElement;
    const titles = Array.from(compiled.querySelectorAll('.card h3')).map((h) =>
      h.textContent?.trim(),
    );
    expect(titles).toContain('ANGULAR 21 CONFERENCE');
  });

  it('updates the detail component while keeping the list visible', async () => {
    const fixture = await createAppAt('/conferences');
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelectorAll('.card').length).toBe(3);
    expect(page.querySelector('.details-section')?.textContent).toContain(
      'Sélectionnez une conférence',
    );

    (page.querySelector('.card') as HTMLElement).click();
    fixture.detectChanges();

    expect(page.querySelectorAll('.card').length).toBe(3);
    expect(page.querySelector('.details-section')?.textContent).toContain('Angular 21 Conference');
    expect(page.querySelector('.details-section')?.textContent).toContain('75 / 100');

    (page.querySelectorAll('.card')[1] as HTMLElement).click();
    fixture.detectChanges();

    expect(page.querySelector('.details-section')?.textContent).toContain('Signals Workshop');
    expect(page.querySelector('.details-section')?.textContent).toContain('24 / 30');
  });

  it('opens the inscription page with the selected conference id', async () => {
    const fixture = await createAppAt('/conferences');
    const page = fixture.nativeElement as HTMLElement;
    const router = TestBed.inject(Router);

    (page.querySelectorAll('.card')[1] as HTMLElement).click();
    fixture.detectChanges();

    const link = page.querySelector('.details-section .btn') as HTMLAnchorElement;
    expect(link.classList.contains('btn-blue')).toBe(true);
    expect(link.getAttribute('href')).toBe('/conferences/inscription/2');
    link.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(router.url).toBe('/conferences/inscription/2');
    expect(page.querySelectorAll('.card').length).toBe(3);
    expect(page.querySelector('.details-section')?.textContent).toContain('Signals Workshop');
    const inscription = page.querySelector('app-conference-list app-inscription-conference');
    expect(inscription).not.toBeNull();
    expect(
      (page.querySelector('.details-section') as HTMLElement).compareDocumentPosition(
        inscription as HTMLElement,
      ),
    ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(inscription?.textContent).toContain('Identifiant de la conférence : 2');
  });

  it('binds the id from a direct inscription URL', async () => {
    const fixture = await createAppAt('/conferences/inscription/1');
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('app-inscription-conference')?.textContent).toContain(
      'Identifiant de la conférence : 1',
    );
    expect(page.querySelectorAll('.card').length).toBe(3);
  });

  it('validates and adds a conference from the lazy admin form', async () => {
    const fixture = await createAppAt();
    const page = fixture.nativeElement as HTMLElement;
    const adminLink = Array.from(page.querySelectorAll('.navbar a')).find(
      (a) => a.textContent?.trim() === 'Admin',
    ) as HTMLAnchorElement;

    expect(page.querySelector('.navbar a[href="/admin/add-conference"]')).toBeNull();
    adminLink.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(TestBed.inject(Router).url).toBe('/admin');
    expect(page.querySelector('app-add-conference')).toBeNull();
    (page.querySelector('app-admin .admin-action') as HTMLAnchorElement).click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(TestBed.inject(Router).url).toBe('/admin/add-conference');
    expect(adminLink.getAttribute('aria-current')).toBe('page');
    expect(page.querySelectorAll('app-admin .section').length).toBe(1);
    const form = page.querySelector(
      'app-admin .section .content app-add-conference form',
    ) as HTMLFormElement;
    expect(form).not.toBeNull();
    expect((form.querySelector('#conference-participants') as HTMLInputElement).value).toBe('0');

    const submit = () => {
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      fixture.detectChanges();
    };
    const enter = (selector: string, value: string) => {
      const field = form.querySelector(selector) as HTMLInputElement | HTMLTextAreaElement;
      field.value = value;
      field.dispatchEvent(new Event('input', { bubbles: true }));
    };

    submit();
    expect(form.textContent).toContain('Le titre est obligatoire.');

    enter('#conference-title', '   ');
    submit();
    expect(form.textContent).toContain('Le titre est obligatoire.');

    enter('#conference-title', 'AB');
    submit();
    expect(form.textContent).toContain('Le titre doit contenir au moins 3 caractères.');

    enter('#conference-id', '1');
    enter('#conference-title', 'Nouvelle conférence');
    enter('#conference-description', 'A'.repeat(101));
    enter('#conference-date', '2028-05-20');
    enter('#conference-place', 'Tunis');
    enter('#conference-capacity', '12');
    submit();
    expect(form.textContent).toContain('La description ne doit pas dépasser 100 caractères.');

    enter('#conference-description', 'Une description utile');
    submit();
    expect(form.textContent).toContain('Cet identifiant existe déjà.');

    enter('#conference-id', '4');
    enter('#conference-capacity', '');
    submit();
    expect(form.textContent).toContain('Le nombre maximal de participants est obligatoire.');
    expect(
      TestBed.inject(ConferenceService)
        .conferences()
        .some((c) => c.id === 4),
    ).toBe(false);

    enter('#conference-capacity', '12');
    submit();
    expect(page.querySelector('.success')?.textContent).toContain('Nouvelle conférence');
    expect(
      TestBed.inject(ConferenceService)
        .conferences()
        .find((c) => c.id === 4),
    ).toMatchObject({
      title: 'Nouvelle conférence',
      maxParticipants: 12,
      nbParticipants: 0,
    });

    (page.querySelector('.success a') as HTMLAnchorElement).click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(page.querySelector('.card')?.parentElement?.textContent).toContain(
      'NOUVELLE CONFÉRENCE',
    );
  });
});
