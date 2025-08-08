import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Players } from './player';

const API = 'http://localhost:3000/players';

@Injectable({
  providedIn: 'root'
})
export class PlayerService {
  constructor (private http: HttpClient) { }

  // Show player present
  getPlayers(): Observable<Players[]>{

    return this.http.get<Players[]>(API);
  }

  // Adding Player
  postPlayer(player: Players): Observable<Players>{
    return this.http.post<Players>(API, player);
  } 

  // delete player

  deletePlayer(id: string){
    return this.http.delete('http://localhost:3000/players/' + id)
  }
}
