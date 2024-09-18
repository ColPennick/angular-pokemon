import { CommonModule, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SearchDisplayComponent } from './search-display/search-display.component';
import { PokeApiService } from '../../services/poke-api.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, SearchDisplayComponent],
  templateUrl: './search.component.component.html',
  styleUrl: './search.component.component.css'
})
export class SearchComponentTsComponent {

  public pokemon: any;

constructor (public pokeApiService: PokeApiService) { }

  getPokemon(): void {
    console.log('getPokemon()');
    const returnvalue: Observable<any> = this.pokeApiService.getPokemon();
    this.pokemon = returnvalue;
    console.log(returnvalue)
  }

}
