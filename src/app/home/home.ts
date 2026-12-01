import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConferenceDetails } from '../conference-details/conference-details';
import { ConferenceService } from '../services/conference';
import { BookingService } from '../services/booking';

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
  private bookingService = inject(BookingService);

  // Les données viennent maintenant du service
  conferences = this.conferenceService.conferences;

  placesRestantes(i: number) {
    return this.conferences[i].maxParticipants - this.conferences[i].nbParticipants;
  }

  couleur(i: number) {
    if (this.placesRestantes(i) == 0) return 'red';
    if (this.placesRestantes(i) < 10) return 'orange';
    return 'green';
  }

  inscrire(i: number) {
    this.bookingService.reserver(this.conferences[i]);
  }

  // Recherche par une partie ou la totalité du titre
  visible(i: number) {
    return this.conferences[i].title.toLowerCase().includes(this.recherche().toLowerCase());
  }
}
