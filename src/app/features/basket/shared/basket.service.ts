import { Injectable, signal } from '@angular/core';
import { Car } from '../../car/shared/car';

export interface BasketItem {
  car: Car;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class BasketService {
  private readonly _items = signal<BasketItem[]>([]);

  readonly items = this._items.asReadonly();

  add(car: Car, quantity = 1): void {
    const items = [...this._items()];

    const existing = items.find(i => i.car.id === car.id);

    if (existing) {
      existing.quantity += quantity;
    } else {
      items.push({ car, quantity });
    }

    this._items.set(items);
  }

  updateQuantity(carId: string, quantity: number): void {
    if (quantity <= 0) {
      this.remove(carId);
      return;
    }

    this._items.set(
      this._items().map(item =>
        item.car.id === carId ? { ...item, quantity } : item
      )
    );
  }

  remove(carId: string): void {
    this._items.set(
      this._items().filter(i => i.car.id !== carId)
    );
  }
}
