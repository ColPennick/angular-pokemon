import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchComponentTsComponent } from './search.component.component';

describe('SearchComponentTsComponent', () => {
  let component: SearchComponentTsComponent;
  let fixture: ComponentFixture<SearchComponentTsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchComponentTsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchComponentTsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
