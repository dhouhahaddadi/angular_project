import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../navbar/navbar';

@Component({
  selector: 'app-accueil',
  imports: [FormsModule, Navbar],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css',
})
export class Accueil {
  // Signals : des variables réactives
  titre = signal('Bienvenue sur ConfApp');
  nom = signal('');
  afficherMessage = signal(false);

  // Méthode appelée au clic sur le bouton
  entrer() {
    this.afficherMessage.set(true);
  }
}
