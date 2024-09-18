import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root' //
})
export class PokeApiService {
  baseUrl = 'https://pokeapi.co/api/v2/';
  endpoint = 'pokemon/';

  constructor(public http: HttpClient) { }

  getPokemon(searchTerm: string | number): Observable<any> {
    const requestString = `${this.baseUrl}${this.endpoint}${searchTerm}`;
    return this.http.get<any>(requestString);
  }

  validateInput(input: number | string): boolean {
    if (typeof input === 'number') {
      return input > 0 && input < 9001;
    } else if (typeof input === 'string') {
      return true;
    }
    return false;
  }
}

