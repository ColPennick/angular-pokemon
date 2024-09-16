import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SearchComponentTsComponent } from './components/search.component/search.component.component';
import { HttpClient, HttpClientModule, provideHttpClient } from '@angular/common/http';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SearchComponentTsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular-pokemon';
}
