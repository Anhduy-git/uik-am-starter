import {Routes} from '@angular/router';
import {MainLayoutComponent} from './layout/main-layout/main-layout.component';
import {CarCatalogPageComponent} from './features/car/pages/catalog/car-catalog-page.component';
import {ProductListComponent} from './features-uik/product/components/list/product-list.component';
import {BasketPageComponent} from './features-uik/basket/pages/basket-page.component';
import {CheckoutPageComponent} from './features-uik/checkout/pages/checkout-page.component';
import {ProductCatalogPageComponent} from './features-uik/product/pages/product-catalog-page.component';

export const routes: Routes = [
  {
    path: '', component: MainLayoutComponent, children: [
      // {path: '', redirectTo: 'cars', pathMatch: 'full'},
      // {path: 'cars', component: CarCatalogPageComponent, data: {title: 'Car catalog'}},
      // {path: 'basket', component: BasketPageComponent, data: {title: 'My basket'}},
      // {path: 'checkout', component: CheckoutPageComponent, data: {title: 'Checkout'}},

      // UIK version
      {path: '', redirectTo: 'products', pathMatch: 'full'},
      {path: 'products', component: ProductCatalogPageComponent},
      {path: 'favorites', component: ProductCatalogPageComponent, data: {favoritesOnly: true}},
      {path: 'basket', component: BasketPageComponent},
      {path: 'checkout', component: CheckoutPageComponent},
    ]
  }
];
