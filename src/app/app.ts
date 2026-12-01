import { Component, signal } from '@angular/core';
import { Home } from './home/home';
import { Accueil } from './accueil/accueil';

@Component({
  selector: 'app-root',
  imports: [Home, Accueil],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('mon-projet');
}
