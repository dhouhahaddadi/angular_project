import { Injectable, computed, signal } from '@angular/core';
import { Conference } from '../models/conference';

// Responsabilité : les réservations
@Injectable({
  providedIn: 'root',//pour créer une seule instance pour l'utiliser partout avec la meme valeur
})
export class BookingService {
  // Les id des conférences réservées
  reservations = signal<number[]>([]);

  // Le nombre de réservations, recalculé automatiquement
  nombre = computed(() => this.reservations().length);

  // Ancienne version : le service vérifiait les places et ajoutait le participant
  // reserver(c: Conference) {
  //   if (c.nbParticipants < c.maxParticipants) {
  //     c.nbParticipants++;
  //     this.reservations.update(liste => [...liste, c.id]);
  //   }
  // }

  // Nouvelle version : le service enregistre seulement la réservation.
  // La vérification est faite par le fils, et les places sont mises à jour par Home.
  reserver(c: Conference) {
    this.reservations.update(liste => [...liste, c.id]);
  }
}
