import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductListComponent } from './product-list.component';
import { Product } from '../../shared/product';

describe('ProductListComponent', () => {
  let component: ProductListComponent;
  let fixture: ComponentFixture<ProductListComponent>;

  const PRODUCTS: Product[] = [
    { id: '1', name: 'Grinder', selected: true } as Product,
    { id: '2', name: 'Excavator', selected: false } as Product,
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductListComponent],
    })
      .overrideComponent(ProductListComponent, {
        set: { template: '' }
      })
      .compileComponents();

    fixture = TestBed.createComponent(ProductListComponent);
    component = fixture.componentInstance;
    component.products = PRODUCTS;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit info event with product', () => {
    // arrange
    const spy = spyOn(component.info, 'emit');

    // act
    component.onInfo(PRODUCTS[0]);

    // assert
    expect(spy).toHaveBeenCalledWith(PRODUCTS[0]);
  });

  it('should emit selected products on selectionChange', () => {
    // arrange
    const spy = spyOn(component.selectionChange, 'emit');

    // act
    component.onSelect();

    // assert
    expect(spy).toHaveBeenCalledWith([PRODUCTS[0]]);
  });
});
