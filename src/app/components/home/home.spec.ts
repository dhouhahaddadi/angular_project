import { TestBed } from '@angular/core/testing';
import { Home } from './home';

describe('Home', () => {
  it('doit créer le composant', () => {
    const fixture = TestBed.createComponent(Home);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
