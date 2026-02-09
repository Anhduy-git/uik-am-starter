import {Component, computed, DestroyRef, HostBinding, inject, OnInit, signal} from '@angular/core';
import {UIK_DIALOG_CONFIG_PRESETS, UikAmModule, UikAppContextHandler} from "@visiativ/uik-am";
import {MatButtonModule} from "@angular/material/button";
import {MatCardModule} from "@angular/material/card";
import {catchError, finalize, map, of, tap} from 'rxjs';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
import {MatIcon} from '@angular/material/icon';
import {MatInput} from '@angular/material/input';
import {MatToolbar} from '@angular/material/toolbar';
import {MatPaginator, PageEvent} from '@angular/material/paginator';
import {MatDialog, MatDialogConfig} from '@angular/material/dialog';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {ProductService} from '../shared/product.service';
import {Product} from '../shared/product';
import {PageLayoutComponent} from '../../../layout/page-layout/page-layout.component';
import {ProductListComponent} from '../components/list/product-list.component';;
import {FormsModule} from '@angular/forms';
import {MatFormField, MatPrefix} from '@angular/material/form-field';
import {ProductInfoDialogComponent} from '../components/info/product-info-dialog.component';
import {ActivatedRoute} from '@angular/router';
import {FavoriteProductService} from '../shared/favorite-product.service';
import {MatCheckbox} from '@angular/material/checkbox';
import {BasketService} from '../../basket/shared/basket.service';


@Component({
  selector: 'app-product-catalog',
  imports: [
    UikAmModule,
    MatButtonModule,
    MatCardModule,
    PageLayoutComponent,
    MatProgressSpinner,
    MatIcon,
    MatFormField,
    MatPrefix,
    MatInput,
    MatToolbar,
    MatPaginator,
    ProductListComponent,
    FormsModule,
    MatCheckbox,
  ],
  templateUrl: './product-catalog-page.component.html',
  // styles are defined in src/theme/components/app/_catalog.scss
})
export class ProductCatalogPageComponent implements OnInit {

  @HostBinding('class') class = 'app-product-catalog';

  private readonly _productService = inject(ProductService);
  private readonly _basketService = inject(BasketService);
  private readonly _favoriteProductService = inject(FavoriteProductService);

  private readonly _dialog = inject(MatDialog);
  private readonly _destroyRef = inject(DestroyRef);
  private readonly _dialogConfigPresets = inject(UIK_DIALOG_CONFIG_PRESETS);
  private readonly _uikAppContextHandler = inject(UikAppContextHandler);
  private readonly _route = inject(ActivatedRoute);

  protected readonly products = signal<Product[]>([]);
  protected readonly loading = signal(true);
  protected readonly total = signal(100);
  protected readonly pageSize = signal(10);
  protected readonly pageIndex = signal(0);
  protected readonly filterValue = signal('');
  protected readonly favoritesOnly = signal(false);
  protected readonly selectedProducts = signal<Product[]>([]);


  ngOnInit(): void {
    const favoritesOnly =
      this._route.snapshot.data['favoritesOnly'] ?? false;

    this.favoritesOnly.set(favoritesOnly);

    this._uikAppContextHandler.setAppContext({
      applicationName: 'ZBL Industries',
      title: 'ZBL Industries',
      subtitle: favoritesOnly ? 'Favorite products catalog' : 'Product catalog'
    });

    this.loadProducts();
  }

  private loadProducts(): void {
    this.loading.set(true);
    this._productService
      .list()
      .pipe(
        takeUntilDestroyed(this._destroyRef),
        map(products => {
          const listProduct = products ?? [];
          return this.favoritesOnly() ?
            listProduct.filter(product => this._favoriteProductService.isFavorite(product.id)) : listProduct;
        }),
        tap((products) => {
          this.products.set(products ?? []);
        }),
        catchError(() => {
          return of([] as Product[]);
        }),
        finalize(() => {
          this.loading.set(false);
        })
      ).subscribe();
  }


  handlePageEvent(event: PageEvent) {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

  openDialog(product: Product, configPreset: MatDialogConfig<any>): void {
    this._dialog.open(ProductInfoDialogComponent, {
      ...configPreset,
      data: product
    });
  }

  openLargeDialog = (product: Product): void => this.openDialog(product,
    this._dialogConfigPresets.large);

  filteredProducts = computed(() => {
    const filterValue = this.filterValue().trim().toLowerCase();
    if (!filterValue) {
      return this.products();
    }
    return this.products().filter(
      (product) => product.name.toLowerCase().includes(filterValue));
  })

  resetFilter(): void {
    this.filterValue.set('');
  }

  onSelect(selectedProduct: Product[]): void {
    this.selectedProducts.set(selectedProduct);
  }

  clearSelection(): void {
    this.products().forEach(p => p.selected = false);
    this.selectedProducts.set([]);
  }

  selectedCount = computed(() => this.selectedProducts().length);

  addSelectedProductsToCart(): void {
    this.selectedProducts().forEach(product => this._basketService.add(product));
  }

  addFavoriteProducts(): void {
    this.selectedProducts().forEach(product => this._favoriteProductService.toggle(product.id));
  }
}
