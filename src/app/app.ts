import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { PlayersModule } from './player/players-module';


@Component({
  selector: 'app-root',
  imports: [PlayersModule, RouterOutlet,RouterLink,],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Tp-angular');
}
