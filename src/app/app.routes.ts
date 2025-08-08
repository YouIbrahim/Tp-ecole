import { Routes } from '@angular/router';
import { PlayersModule } from './player/players-module';
import { PlayerForm } from './player/player-form/player-form';
import { PlayerList } from './player/player-list/player-list';

export const routes: Routes = [
    {
        path: 'Home',
        component: PlayersModule
    },
    {
        path: 'player/add',
        component: PlayerForm
    },
    {
        path: 'player/list',
        component: PlayerList
    },

];
