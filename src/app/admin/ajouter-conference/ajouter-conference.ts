import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ajouter-conference',
  imports: [],
  templateUrl: './ajouter-conference.html',
  styleUrl: './ajouter-conference.css',
})
export class AjouterConference {
  // Rempli automatiquement par data: { titre: ... } de la route (withComponentInputBinding)
  titre = input<string>();
}
