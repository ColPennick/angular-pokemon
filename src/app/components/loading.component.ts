import { Component } from '@angular/core';
import { LoadingService } from '../services/loading.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading',
  template: `
  {{loading$ | async}}
    <div *ngIf="loading$ | async" class="loading-overlay">
      <div class="loading-spinner"></div>
    </div>
  `,
  styleUrls: ['./loading.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class LoadingComponent {
  loading$;

  constructor(private loadingService: LoadingService) {
    this.loading$ = this.loadingService.loading;
  }
}
