import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { SearchDisplayComponent } from './search-display/search-display.component';
import { PokeApiService } from '../../services/poke-api.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SearchDisplayComponent],
  templateUrl: './search.component.component.html',
  styleUrls: ['./search.component.component.css']
})
export class SearchComponentTsComponent {
  public pokemon: any;

  constructor(public pokeApiService: PokeApiService) { }

  onSearch(searchTerm: string): void {
    if (this.pokeApiService.validateInput(searchTerm)) {
      this.pokeApiService.getPokemon(searchTerm).subscribe(
        data => {
          this.pokemon = data;
        },
        error => {
          console.error('Error fetching Pokémon', error);
        }
      );
    } else {
      console.error('Invalid input');
    }
  }
}

