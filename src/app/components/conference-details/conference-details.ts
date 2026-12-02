import { Component, inject, input, output } from '@angular/core';
import { Router } from '@angular/router';
import { Conference } from '../../models/conference';
import { BookingService } from '../../services/booking';

@Component({
  selector: 'app-conference-details',
  imports: [],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  // input : la conférence REÇUE du parent (Home)
  conference = input<Conference>();

  // Ancienne version : l'output n'envoyait aucune valeur
  // inscription = output();

  // output : envoie au parent (Home) le nombre de places restantes
  inscription = output<number>();

  private bookingService = inject(BookingService);

  // Le Router permet de changer de page depuis le TypeScript
  private router = inject(Router);

  // Déplacée depuis Home
  placesRestantes(c: Conference) {
    return c.maxParticipants - c.nbParticipants;
  }

  // Déplacée depuis Home
  mettreAJourPlaces(c: Conference) {
    c.nbParticipants++;
  }

  // Ancienne version
  // inscrire(c: Conference) {
  //   if (c.nbParticipants < c.maxParticipants) {
  //     this.bookingService.reserver(c);
  //     this.inscription.emit();
  //   }
  // }

  inscrire(c: Conference) {
    if (this.placesRestantes(c) > 0) {
      this.bookingService.reserver(c);                 // enregistre la réservation (compteur de la navbar)
      this.mettreAJourPlaces(c);                       // ajoute un participant
      this.inscription.emit(this.placesRestantes(c));  // envoie les places restantes au père
      this.router.navigate(['/inscription', c.id]);    // envoie l'id dans l'URL : /inscription/2
    }
  }
}
