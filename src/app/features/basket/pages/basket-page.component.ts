import {Component, HostBinding, inject} from '@angular/core';
import {BasketService} from '../shared/basket.service';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {MatCard} from '@angular/material/card';
import {CurrencyPipe} from '@angular/common';
import {BasketItemComponent} from '../components/basket-item.component';
import {RouterLink} from '@angular/router';
import {PageLayoutComponent} from '../../../layout/page-layout/page-layout.component';

@Component({
  selector: 'app-basket-page',
  templateUrl: './basket-page.component.html',
  imports: [
    MatButton,
    BasketItemComponent,
    RouterLink,
    PageLayoutComponent
  ]
})
export class BasketPageComponent {
  @HostBinding('class') class = 'app-basket-page';

  readonly basket = inject(BasketService);
  readonly items = this.basket.items;
}
