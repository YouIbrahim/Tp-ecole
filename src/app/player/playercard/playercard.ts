import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Players } from '../player';
import { PlayerService } from '../player.service';

@Component({
  selector: 'pl-player-card',
  standalone: false,
  templateUrl: './playercard.html',
  styleUrl: './playercard.css'
})
export class Playercard {
  @Input() player!: Players;
  @Input() isPlayerInfoVisible: boolean = false;

  @Output() delete = new EventEmitter<string>();

  constructor(private playerService: PlayerService) { }

  onDelete() {
    // Logic to delete the player can be added here
    console.log(`Deleting Player: ${this.player?.id}`);
    // You might want to emit an event or call a service to handle the deletion
    const playerId = this.player?.id;
    if (playerId !== undefined){
      this.delete.emit(playerId);
    }

  }
}
