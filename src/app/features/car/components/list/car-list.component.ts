import {Component, EventEmitter, HostBinding, Input, Output} from '@angular/core';
import {Car} from '../../shared/car';
import {MatCard, MatCardContent} from '@angular/material/card';
import {MatGridList, MatGridTile} from '@angular/material/grid-list';
import {CarCardComponent} from './car-card.component';

@Component({
  selector: 'app-car-list',
  templateUrl: './car-list.component.html',
  imports: [
    MatCard,
    MatCardContent,
    MatGridTile,
    MatGridList,
    CarCardComponent
  ]
})
export class CarListComponent {
  @HostBinding('class') class = 'app-car-list';
  @Input() cars: Car[] = [];
  @Output() info = new EventEmitter<Car>();

  onInfo(car: Car) {
    this.info.emit(car);
  }
}
