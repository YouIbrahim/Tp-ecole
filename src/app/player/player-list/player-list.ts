import { Component, OnInit } from '@angular/core';
import { PlayerService } from '../player.service';
import { Players } from '../player';

@Component({
  selector: 'pl-player-list',
  standalone: false,
  templateUrl: './player-list.html',
  styleUrl: './player-list.css'
})
export class PlayerList implements OnInit {

  playersObj: Players[] = [];

  constructor(private playerService: PlayerService) {}

  ngOnInit(): void {
    this.playerService.getPlayers()
      .subscribe((playersObj: Players[]) => {this.playersObj = playersObj;
      console.log(this.playersObj);
    });
      
  }

  onPlayerDelete(playerId: string){ 
    if(playerId){
      this.playerService.deletePlayer(playerId).subscribe({
        next: () => {
          this.playersObj = this.playersObj.filter(player => player.id !== playerId);
          console.log('Player deleted', playerId)
        },
        error: err =>{
          console.error('Delete failed:', err);
          window.location.reload();
        }
      })
    }else{
      console.error('Invalid PlayerId ' , playerId)
    }
    
  }

}
  



