import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConferenceDetails } from '../conference-details/conference-details';
import { ConferenceService } from '../../services/conference';
// Ancienne version : Home utilisait aussi BookingService
// import { BookingService } from '../../services/booking';

@Component({
  selector: 'app-home',
  imports: [FormsModule, ConferenceDetails],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
    recherche = signal('');

  // Position (index) de la conférence cliquée, -1 = aucune
  selection = signal(-1);

  // Injection des services
  private conferenceService = inject(ConferenceService);
  // private bookingService = inject(BookingService);

  // Les données viennent maintenant du service
  conferences = this.conferenceService.conferences;

  // Message affiché après une inscription
  message = signal('');

  // Ancienne version : déplacée dans le fils
  // placesRestantes(i: number) {
  //   return this.conferences[i].maxParticipants - this.conferences[i].nbParticipants;
  // }

  // Ancienne version 
  // couleur(i: number) {
  //   if (this.placesRestantes(i) == 0) return 'red';
  //   if (this.placesRestantes(i) < 10) return 'orange';
  //   return 'green';
  // }

  // Ancienne version : l'inscription était faite par Home
  // inscrire(i: number) {
  //   this.bookingService.reserver(this.conferences[i]);
  // }

  // Ancienne version : déplacée dans le fils
  // mettreAJourPlaces(i: number) {
  //   this.conferences[i].nbParticipants++;
  // }

  // Appelée quand le fils émet "inscription" : places = la valeur envoyée par le fils
  afficherConfirmation(places: number) {
    this.message.set('Inscription réussie, il reste ' + places + ' places.');
  }

  // Recherche par une partie ou la totalité du titre
  visible(i: number) {
    return this.conferences[i].title.toLowerCase().includes(this.recherche().toLowerCase());
  }
}
