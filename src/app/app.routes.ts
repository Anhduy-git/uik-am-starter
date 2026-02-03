import {Routes} from '@angular/router';
import {MainLayoutComponent} from './layout/main-layout/main-layout.component';
import {CarCatalogPageComponent} from './features/car/pages/catalog/car-catalog-page.component';
import {BasketPageComponent} from './features/basket/pages/basket-page.component';
import {CheckoutPageComponent} from './features/checkout/pages/checkout-page.component';

export const routes: Routes = [
  {
    path: '', component: MainLayoutComponent, children: [
      {path: '', redirectTo: 'cars', pathMatch: 'full'},
      {path: 'cars', component: CarCatalogPageComponent, data: {title: 'Car catalog'}},
      {path: 'basket', component: BasketPageComponent, data: {title: 'My basket'}},
      {path: 'checkout', component: CheckoutPageComponent, data: {title: 'Checkout'}},
    ]
  }
];
