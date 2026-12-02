import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
// Ancienne version : la navbar était affichée dans l'accueil
// import { Navbar } from '../navbar/navbar';

@Component({
  selector: 'app-accueil',
  // Ancienne version : imports: [FormsModule, Navbar],
  imports: [FormsModule],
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
