import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-display',
  standalone: true,
imports: [CommonModule, ReactiveFormsModule, FormsModule],

  templateUrl: './search-display.component.html',
  styleUrl: './search-display.component.css'
})
export class SearchDisplayComponent {
  @Output()
  public buttonClicked = new EventEmitter<void>();

  public form = new FormControl();

  updateName(): void {
    console.log('updateName');
    this.buttonClicked.emit();
  }

}
