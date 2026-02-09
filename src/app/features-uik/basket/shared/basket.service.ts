import {computed, Injectable, signal} from '@angular/core';

import {Product} from '../../product/shared/product';

export interface BasketItem {
  product: Product;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class BasketService {
  private readonly _items = signal<BasketItem[]>([]);

  readonly items = this._items.asReadonly();

  readonly basketCount = computed(() => this.items().reduce(
    (sum, basketItem) =>
    sum + basketItem.quantity, 0
  ));

  add(product: Product, quantity = 1): void {
    const items = [...this._items()];

    const existing = items.find(i => i.product.id === product.id);

    if (existing) {
      existing.quantity += quantity;
    } else {
      items.push({ product, quantity });
    }

    this._items.set(items);
  }

  updateQuantity(productId: string, quantity: number): void {
    if (quantity <= 0) {
      this.remove(productId);
      return;
    }

    this._items.set(
      this._items().map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }

  remove(productId: string): void {
    this._items.set(
      this._items().filter(i => i.product.id !== productId)
    );
  }
}
