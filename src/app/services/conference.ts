import { Injectable } from '@angular/core';
import { Conference } from '../models/conference';

// Responsabilité : le catalogue des conférences
@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  conferences: Conference[] = [
    { id: 1, title: 'ANGULAR 21 CONFERENCE', description: 'Nouveautés d\'Angular 21', date: '15/11/2027', place: 'Tunis', maxParticipants: 50, nbParticipants: 25 },
    { id: 2, title: 'SIGNALS WORKSHOP', description: 'Atelier sur les signals', date: '30/11/2027', place: 'Ariana', maxParticipants: 30, nbParticipants: 24 },
    { id: 3, title: 'WEB CONFERENCE', description: 'Conférence sur le web', date: '20/11/2027', place: 'Sousse', maxParticipants: 40, nbParticipants: 40 }
  ];
}
