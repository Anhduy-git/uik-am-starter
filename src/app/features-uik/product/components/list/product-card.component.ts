import {Component, EventEmitter, HostBinding, inject, Input, Output} from '@angular/core';
import {CommonModule, formatDate} from '@angular/common';
import {MatCardModule} from '@angular/material/card';
import {MatChip, MatChipSet} from '@angular/material/chips';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {MatMenu, MatMenuItem, MatMenuTrigger} from '@angular/material/menu';
import {BasketService} from '../../../basket/shared/basket.service';
import {Product} from '../../shared/product';

@Component({
  selector: ' app-product-card',
  imports: [CommonModule, MatCardModule, MatChipSet, MatChip, MatButton, MatIcon, MatMenuTrigger, MatMenu, MatMenuItem, MatIconButton],
  templateUrl: './product-card.component.html'
})
export class ProductCardComponent {
  @HostBinding('class') class = 'app-product-card';
  @Input() product!: Product;

  @Output() infoClick = new EventEmitter<Product>();

  private readonly basketService = inject(BasketService);

  onInfo(): void {
    this.infoClick.emit(this.product);
  }

  addToCart(): void {
    this.basketService.add(this.product);
  }

  onFavoriteIconClick(product: Product) {
    product.isFavorite = !product.isFavorite;
  }
}
