import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarCatalogPageComponent } from './car-catalog-page.component';

describe('HomeComponent', () => {
  let component: CarCatalogPageComponent;
  let fixture: ComponentFixture<CarCatalogPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarCatalogPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarCatalogPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
