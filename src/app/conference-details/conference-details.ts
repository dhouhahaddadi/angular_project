import { Component, input, output } from '@angular/core';
import { Conference } from '../models/conference';

@Component({
  selector: 'app-conference-details',
  imports: [],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  // input : la conférence REÇUE du parent (Home)
  conference = input<Conference>();

  // output : l'événement ENVOYÉ au parent quand on clique sur "S'inscrire"
  inscription = output();
}
