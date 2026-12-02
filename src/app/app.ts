import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
// Ancienne version : Home et Accueil étaient affichés directement par App
// import { Home } from './components/home/home';
// import { Accueil } from './components/accueil/accueil';

@Component({
  selector: 'app-root',
  // Ancienne version : imports: [Home, Accueil],
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('mon-projet');
}
