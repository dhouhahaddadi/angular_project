import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-first-c',
  imports: [FormsModule],
  templateUrl: './first-c.html',
  styleUrl: './first-c.css',
})
export class FirstC {
  p1=signal("Bonjour")
    methodeA(){return 2}
    isPending=signal(false);
    verif(){alert('ok');}
    p2=signal("Angular");
}
