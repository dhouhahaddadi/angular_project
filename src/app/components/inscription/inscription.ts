import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConferenceService } from '../../services/conference';

@Component({
  selector: 'app-inscription',
  imports: [RouterLink],
  templateUrl: './inscription.html',
  styleUrl: './inscription.css',
})
export class Inscription {
  // Rempli automatiquement avec le :id de l'URL (grâce à withComponentInputBinding)
  id = input<string>();

  private conferenceService = inject(ConferenceService);

  // On retrouve la conférence grâce à l'id (Number car l'URL donne du texte)
  conference = computed(() =>
    this.conferenceService.conferences.find(c => c.id == Number(this.id()))
  );
}
