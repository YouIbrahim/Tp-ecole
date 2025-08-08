import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Players } from '../player';
import { PlayerService } from '../player.service';

@Component({
  selector: 'player-form',
  standalone: true,
  templateUrl: './player-form.html',
  styleUrl: './player-form.css',
  imports: [ReactiveFormsModule]
})
export class PlayerForm {

  player: Players = {
    id: '',
    firstname: '',
    lastname: '',
    teamid: 0,
    position: '',
    age: 0
  };

  message: String = '';
  hideBtn: boolean = false;

    protected ageMax = 70;
    protected ageMin = 18;

    playerForm: FormGroup = new FormGroup({
      firstname: new FormControl('', Validators.required),
      lastname: new FormControl('', Validators.required),
      teamid: new FormControl('', [Validators.required]),
      position: new FormControl('', [Validators.required]),
      age: new FormControl('', [Validators.min(this.ageMin), Validators.max(this.ageMax)])
    })

  constructor(
    private playerService: PlayerService,
    private router : Router
  ){}


}
