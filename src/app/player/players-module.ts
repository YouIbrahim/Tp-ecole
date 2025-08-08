import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerForm } from './player-form/player-form';
import { PlayerList } from './player-list/player-list';
import { PlayerFilter } from './player-filter/player-filter';
import { Playercard } from './playercard/playercard';



@NgModule({
  declarations: [
    PlayerList,
    PlayerFilter,
    Playercard,
  ],
  imports: [
    CommonModule,PlayerForm
  ],
  exports: [PlayerList,PlayerForm]
})
export class PlayersModule { }
