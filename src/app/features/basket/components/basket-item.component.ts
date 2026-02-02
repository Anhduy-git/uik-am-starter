import {Component, Input, inject, HostBinding} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';

import { BasketItem, BasketService } from '../shared/basket.service';

@Component({
  selector: 'app-basket-item',
  templateUrl: './basket-item.component.html',
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
  ]

})
export class BasketItemComponent {
  @HostBinding('class') class = 'app-basket-item';

  @Input() item!: BasketItem;

  readonly FIXED_PRICE = 10000;

  private readonly basketService = inject(BasketService);

  onRemove(): void {
    this.basketService.remove(this.item.car.id);
  }

  onQuantityChange(quantity: number): void {
    this.basketService.updateQuantity(this.item.car.id, quantity);
  }
}
