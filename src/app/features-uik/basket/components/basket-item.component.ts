import {Component, Input, inject, HostBinding} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';

import { BasketItem, BasketService } from '../shared/basket.service';
import {MatChip, MatChipSet} from '@angular/material/chips';

@Component({
  selector: 'app-basket-item',
  templateUrl: './basket-item.component.html',
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatChip,
    MatChipSet,
  ]

})
export class BasketItemComponent {
  @HostBinding('class') class = 'app-basket-item';

  @Input() item!: BasketItem;

  private readonly _basketService = inject(BasketService);

  onRemove(): void {
    this._basketService.remove(this.item.product.id);
  }

  onQuantityChange(quantity: number): void {
    this._basketService.updateQuantity(this.item.product.id, quantity);
  }
}
