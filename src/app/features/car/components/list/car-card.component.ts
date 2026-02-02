import {Component, EventEmitter, HostBinding, inject, Input, Output} from '@angular/core';
import {CommonModule, formatDate} from '@angular/common';
import {MatCardModule} from '@angular/material/card';
import {Car} from '../../shared/car';
import {MatChip, MatChipSet} from '@angular/material/chips';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {MatMenu, MatMenuItem, MatMenuTrigger} from '@angular/material/menu';
import {BasketService} from '../../../basket/shared/basket.service';

@Component({
  standalone: true,
  selector: ' app-car-card',
  imports: [CommonModule, MatCardModule, MatChipSet, MatChip, MatButton, MatIcon, MatMenuTrigger, MatMenu, MatMenuItem, MatIconButton],
  templateUrl: './car-card.component.html'
})
export class CarCardComponent {
  @HostBinding('class') class = 'app-car-card';
  @Input() car!: Car;

  @Output() infoClick = new EventEmitter<Car>();

  private readonly basketService = inject(BasketService);

  onInfo(): void {
    this.infoClick.emit(this.car);
  }

  addToCart(): void {
    this.basketService.add(this.car);
  }
}
