import {Injectable, signal} from '@angular/core';


@Injectable({
  providedIn: 'root',
})
export class FavoriteProductService {
  private readonly _favoriteIds = signal<Set<string>>(new Set());

  toggle(productId: string): void {
    const next = new Set(this._favoriteIds());
    next.has(productId)
      ? next.delete(productId)
      : next.add(productId);

    this._favoriteIds.set(next);
  }

  isFavorite(productId: string): boolean {
    return this._favoriteIds().has(productId);
  }

  get favoriteIds(): Set<string> {
    return this._favoriteIds();
  }

}
