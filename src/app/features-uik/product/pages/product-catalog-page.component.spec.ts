import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductCatalogPageComponent } from './product-catalog-page.component';
import { ProductService } from '../shared/product.service';
import { FavoriteProductService } from '../shared/favorite-product.service';
import { BasketService } from '../../basket/shared/basket.service';
import { ActivatedRoute } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import {UIK_DIALOG_CONFIG_PRESETS, UikAppContextHandler, UikAppContextToAppTitleConverter} from '@visiativ/uik-am';
import { of } from 'rxjs';
import { Product } from '../shared/product';
import {MockUikAppContextToAppTitleConverter} from '../../../../testing/mock-uik-app-context-to-app-title-converter';

describe('ProductCatalogPageComponent (essential)', () => {
  let component: ProductCatalogPageComponent;
  let fixture: ComponentFixture<ProductCatalogPageComponent>;
  let productService: jasmine.SpyObj<ProductService>;
  let basketService: BasketService;

  const PRODUCTS: Product[] = [
    { id: '1', name: 'Grinder', price: 100 } as Product,
    { id: '2', name: 'Excavator', price: 200 } as Product,
  ];

  beforeEach(async () => {
    productService = jasmine.createSpyObj('ProductService', ['list']);
    productService.list.and.returnValue(of(PRODUCTS));

    await TestBed.configureTestingModule({
      imports: [ProductCatalogPageComponent],
      providers: [
        { provide: ProductService, useValue: productService },
        FavoriteProductService,
        BasketService,
        { provide: MatDialog, useValue: jasmine.createSpyObj('MatDialog', ['open']) },
        { provide: UIK_DIALOG_CONFIG_PRESETS, useValue: { large: {} } },
        { provide: UikAppContextHandler, useValue: jasmine.createSpyObj('UikAppContextHandler', ['setAppContext']) },
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { data: {} } }
        },
        {
          provide: UikAppContextToAppTitleConverter,
          useClass: MockUikAppContextToAppTitleConverter
        }
      ]
    })
    .overrideComponent(ProductCatalogPageComponent, {
      set: { template: '' }
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductCatalogPageComponent);
    component = fixture.componentInstance;
    basketService = TestBed.inject(BasketService);

    fixture.detectChanges();
  });

  it('should load products on init', () => {
    // assert
    expect(productService.list).toHaveBeenCalled();
    expect(component.products().length).toBe(2);
    expect(component.loading()).toBeFalse();
  });

  it('should filter products by name', () => {
    // arrange
    component.filterValue.set('grin');

    // act
    const result = component.filteredProducts();

    // assert
    expect(result.length).toBe(1);
    expect(result[0].name).toBe('Grinder');
  });

  it('should update selected products and count', () => {
    // arrange & act
    component.onSelect([PRODUCTS[0]]);
    // assert
    expect(component.selectedProducts().length).toBe(1);
    expect(component.selectedCount()).toBe(1);
  });

  it('should add selected products to basket', () => {
    // arrange
    spyOn(basketService, 'add');
    component.onSelect(PRODUCTS);

    // act
    component.addSelectedProductsToCart();

    // assert
    expect(basketService.add).toHaveBeenCalledTimes(2);
  });
});
