import {Component, DestroyRef, HostBinding, inject, OnInit, signal} from '@angular/core';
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
import {MatPaginator, PageEvent} from '@angular/material/paginator';
import {CarInfoDialogComponent} from '../../components/info/car-info-dialog.component';
import {MatDialog} from '@angular/material/dialog';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';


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
    MatPaginator,
  ],
  templateUrl: './car-catalog-page.component.html',
  // styles are defined in src/theme/components/app/_catalog.scss
})
export class CarCatalogPageComponent implements OnInit {

  @HostBinding('class') class = 'app-car-catalog';

  private readonly _carsService = inject(CarService);
  private readonly _dialog = inject(MatDialog);
  private readonly destroyRef = inject(DestroyRef);

  readonly cars = signal<Car[]>([]);
  readonly loading = signal(true);
  readonly total = signal(100);
  readonly pageSize = signal(10);
  readonly pageIndex = signal(0);

  ngOnInit(): void {
    this.loadCars();
  }

  private loadCars(): void {
    this.loading.set(true);
    this._carsService
      .list()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        tap((cars) => {
          console.log(cars)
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


  handlePageEvent(event: PageEvent) {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

  openCarInfo(car: Car): void {
    this._dialog.open(CarInfoDialogComponent, {
      data: car,
      width: '900px',
      maxWidth: '95vw',
    });
  }
}
