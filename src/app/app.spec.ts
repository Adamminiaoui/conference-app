import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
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
    const titles = Array.from(compiled.querySelectorAll('.card h3')).map((h) => h.textContent?.trim());
    expect(titles).toContain('ANGULAR 21 CONFERENCE');
  });

  it('updates the detail component while keeping the list visible', async () => {
    const fixture = await createAppAt('/conferences');
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelectorAll('.card').length).toBe(3);
    expect(page.querySelector('.details-section')?.textContent).toContain('Sélectionnez une conférence');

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

  it('registers through the detail component and returns to the list selection', async () => {
    const fixture = await createAppAt('/conferences');
    const page = fixture.nativeElement as HTMLElement;

    (page.querySelector('.card') as HTMLElement).click();
    fixture.detectChanges();

    (page.querySelector('.details-section .btn') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(page.querySelectorAll('.card').length).toBe(3);
    expect(page.querySelector('.card')?.textContent).toContain('24');
    expect(page.querySelector('.details-section')?.textContent).toContain('Sélectionnez une conférence');
  });
});
