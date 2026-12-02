import { Component, input } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  // Rempli automatiquement par data: { titre: ... } de la route (withComponentInputBinding)
  titre = input<string>();
}
