import {Component, EventEmitter, HostBinding, Input, Output} from '@angular/core';
import {ProductCardComponent} from './product-card.component';
import {Product} from '../../shared/product';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  imports: [
    ProductCardComponent
  ]
})
export class ProductListComponent {

  @HostBinding('class') class = 'app-product-list';
  @Input() products: Product[] = [];
  @Input() favoritesOnly!: boolean;
  @Output() info = new EventEmitter<Product>();
  @Output() selectionChange = new EventEmitter<Product[]>();

  onInfo(product: Product) {
    this.info.emit(product);
  }

  onSelect() {
    this.selectionChange.emit(this.products.filter(product => product.selected));
  }
}
