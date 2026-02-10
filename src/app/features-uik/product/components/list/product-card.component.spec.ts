import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductCardComponent } from './product-card.component';
import { BasketService } from '../../../basket/shared/basket.service';
import { FavoriteProductService } from '../../shared/favorite-product.service';
import { Product } from '../../shared/product';

describe('ProductCardComponent', () => {
  let component: ProductCardComponent;
  let fixture: ComponentFixture<ProductCardComponent>;
  let basketService: jasmine.SpyObj<BasketService>;
  let favoriteService: jasmine.SpyObj<FavoriteProductService>;

  const PRODUCT: Product = {
    id: '1',
    name: 'Grinder',
    price: 100,
    selected: false
  } as Product;

  beforeEach(async () => {
    basketService = jasmine.createSpyObj('BasketService', ['add']);
    favoriteService = jasmine.createSpyObj('FavoriteProductService', [
      'toggle',
      'isFavorite'
    ]);

    await TestBed.configureTestingModule({
      imports: [ProductCardComponent],
      providers: [
        { provide: BasketService, useValue: basketService },
        { provide: FavoriteProductService, useValue: favoriteService }
      ]
    })
      .overrideComponent(ProductCardComponent, {
        set: { template: '' }
      })
      .compileComponents();

    fixture = TestBed.createComponent(ProductCardComponent);
    component = fixture.componentInstance;
    component.product = { ...PRODUCT };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit infoClick with product', () => {
    // arrange
    const spy = spyOn(component.infoClick, 'emit');

    // act
    component.onInfo();

    // assert
    expect(spy).toHaveBeenCalledWith(component.product);
  });

  it('should add product to basket', () => {
    // act
    component.addToCart();

    // assert
    expect(basketService.add).toHaveBeenCalledWith(component.product);
  });

  it('should toggle favorite product', () => {
    // act
    component.onFavoriteIconClick(component.product);

    // assert
    expect(favoriteService.toggle).toHaveBeenCalledWith('1');
  });

  it('should return favorite status', () => {
    // arrange
    favoriteService.isFavorite.and.returnValue(true);

    // act
    const result = component.isFavorite('1');

    // assert
    expect(result).toBeTrue();
    expect(favoriteService.isFavorite).toHaveBeenCalledWith('1');
  });

  it('should toggle selection and emit selectionChange', () => {
    // arrange
    const spy = spyOn(component.selectionChange, 'emit');

    // act
    component.onSelect(component.product);

    // assert
    expect(component.product.selected).toBeTrue();
    expect(spy).toHaveBeenCalled();
  });
});
