import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BookingService } from '../../services/booking';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  // Ancienne version : liens gérés à la main avec un signal
  // pages = ['Accueil', 'Profil', 'Conférences', 'Amis', 'Notifications', 'Admin'];
  // pageActive = signal('Accueil');
  // choisir(page: string) {
  //   this.pageActive.set(page);
  // }

  // Le même service que dans le fils ConferenceDetails (singleton)
  booking = inject(BookingService);
}
