import {Routes} from '@angular/router';
import {MainLayoutComponent} from './layout/main-layout/main-layout.component';
import {CarCatalogPageComponent} from './features/car/pages/catalog/car-catalog-page.component';
import {BasketPageComponent} from './features/basket/pages/basket-page.component';
import {CheckoutPageComponent} from './features/checkout/pages/checkout-page.component';

export const routes: Routes = [
  {
    path: '', component: MainLayoutComponent, children: [
      {path: '', redirectTo: 'cars', pathMatch: 'full'},
      {path: 'cars', component: CarCatalogPageComponent},
      {path: 'basket', component: BasketPageComponent},
      {path: 'checkout', component: CheckoutPageComponent},
    ]
  }
];
