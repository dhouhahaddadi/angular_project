import { Component, inject, signal } from '@angular/core';
import { BookingService } from '../services/booking';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  // La liste des liens du menu
  pages = ['Accueil', 'Profil', 'Conférences', 'Amis', 'Notifications', 'Admin'];

  // Signal : le lien actuellement sélectionné
  pageActive = signal('Accueil');

  // Le même service que dans Home (singleton)
  booking = inject(BookingService);

  choisir(page: string) {
    this.pageActive.set(page);
  }
}
