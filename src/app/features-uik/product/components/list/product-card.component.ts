import {Component, EventEmitter, HostBinding, inject, Input, Output} from '@angular/core';
import {CommonModule, formatDate} from '@angular/common';
import {MatCardModule} from '@angular/material/card';
import {MatChip, MatChipSet} from '@angular/material/chips';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {MatMenu, MatMenuItem, MatMenuTrigger} from '@angular/material/menu';
import {BasketService} from '../../../basket/shared/basket.service';
import {Product} from '../../shared/product';
import {FavoriteProductService} from '../../shared/favorite-product.service';
import {MatCheckbox} from '@angular/material/checkbox';
import {FormsModule} from '@angular/forms';

@Component({
  selector: ' app-product-card',
  imports: [CommonModule, MatCardModule, MatChipSet, MatChip, MatButton, MatIcon, MatMenuTrigger, MatMenu, MatMenuItem, MatIconButton, MatCheckbox, FormsModule],
  templateUrl: './product-card.component.html'
})
export class ProductCardComponent {
  @HostBinding('class') class = 'app-product-card';
  @Input() product!: Product;
  @Input() favoritesOnly!: boolean;

  @Output() infoClick = new EventEmitter<Product>();
  @Output() selectionChange = new EventEmitter<Product>();

  private readonly _basketService = inject(BasketService);
  private readonly _favoriteProductService = inject(FavoriteProductService);

  onInfo(): void {
    this.infoClick.emit(this.product);
  }

  addToCart(): void {
    this._basketService.add(this.product);
  }

  onFavoriteIconClick(product: Product) {
    this._favoriteProductService.toggle(product.id)
  }

  isFavorite(id: string) {
    return this._favoriteProductService.isFavorite(id);
  }

  onSelect(product: Product): void {
    product.selected = !product.selected;
    this.selectionChange.emit();
  }

}
