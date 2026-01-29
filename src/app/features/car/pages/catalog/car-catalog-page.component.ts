import {Component, HostBinding, inject, OnInit, signal} from '@angular/core';
import {UikAmModule} from "@visiativ/uik-am";
import {MatButtonModule} from "@angular/material/button";
import {MatCardModule} from "@angular/material/card";
import {PageLayoutComponent} from '../../../../layout/page-layout/page-layout.component';
import {CarService} from '../../shared/car.service';
import {Car} from '../../shared/car';
import {catchError, finalize, of, tap} from 'rxjs';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
import {CarListComponent} from '../../components/list/car-list.component';
import {MatIcon} from '@angular/material/icon';
import {MatFormField, MatInput} from '@angular/material/input';
import {MatToolbar} from '@angular/material/toolbar';


@Component({
  selector: 'app-car-catalog',
  imports: [
    UikAmModule,
    MatButtonModule,
    MatCardModule,
    PageLayoutComponent,
    MatProgressSpinner,
    CarListComponent,
    MatIcon,
    MatFormField,
    MatInput,
    MatToolbar,
  ],
  templateUrl: './car-catalog-page.component.html',
  // styles are defined in src/theme/components/app/_catalog.scss
})
export class CarCatalogPageComponent implements OnInit {
  @HostBinding('class') class = 'app-car-catalog';

  private readonly carsService = inject(CarService);
  readonly cars = signal<Car[]>([]);
  readonly loading = signal(true);

  ngOnInit(): void {
    this.loadCars();
  }

  private loadCars(): void {
    this.loading.set(true);
    this.carsService
      .list()
      .pipe(
        tap((cars) => {
          this.cars.set(cars ?? []);
        }),
        catchError(() => {
          return of([] as Car[]);
        }),
        finalize(() => {
          this.loading.set(false);
        })
      ).subscribe();
  }
}
