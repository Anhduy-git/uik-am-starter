import { TestBed } from '@angular/core/testing';
import { FavoriteProductService } from './favorite-product.service';

describe('FavoriteProductService', () => {
  let service: FavoriteProductService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FavoriteProductService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add product to favorites when toggled', () => {
    service.toggle('1');

    expect(service.isFavorite('1')).toBeTrue();
  });

  it('should remove product from favorites when toggled twice', () => {
    service.toggle('1');
    service.toggle('1');

    expect(service.isFavorite('1')).toBeFalse();
  });

  it('should return false for non-favorite product', () => {
    expect(service.isFavorite('unknown')).toBeFalse();
  });
});
