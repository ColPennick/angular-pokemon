import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PokeApiService {

  baseUrl = 'https://pokeapi.co/api/v2/';
  endpoint = 'pokemon/';
  requestString = this.baseUrl + this.endpoint + 'ditto'; // debug string to be removed 
  
  // ToDo:
  // valid search input = id, case-insenitivwe name
  // if user enters a number, search by id (max 4 digit), else search by name (caswe-insensitive)
  // add ErrorHandler in case of no results found
  // add visual indicator of loading utilizing HttpInterceptor

  constructor(public http: HttpClient) { }

  /**
   * 
   * @returns {Observable<any>} - Returns an observable of the response from the API.
   */
  getPokemon(): Observable<any> {
    console.log('getPokenon()');
    console.log("request adress: "+ this.requestString);
    return this.http.get<any>(this.requestString);
  }

  /**
  * Validates the input to ensure it is a number between 1 and 9000 or a string.
  * @param {number | string} input - The input to validate.
  * @returns {boolean} - Returns true if the input is valid, otherwise false.
  */
  validateInput(input: number | string): boolean {
    console.log('validateInput()');
    if (typeof input === 'number') {
      if (input > 0 && input < 9001) {
        return true;
      }
    } else if (typeof input === 'string') {
      return true;
    }
    return false;
  }



}
