import {Component, HostBinding, inject, OnInit} from '@angular/core';
import {BasketService} from '../shared/basket.service';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {MatCard} from '@angular/material/card';
import {CurrencyPipe} from '@angular/common';
import {BasketItemComponent} from '../components/basket-item.component';
import {RouterLink} from '@angular/router';
import {PageLayoutComponent} from '../../../layout/page-layout/page-layout.component';
import {UikAppContextHandler} from '@visiativ/uik-am';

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
export class BasketPageComponent implements OnInit {
  @HostBinding('class') class = 'app-basket-page';

  protected readonly basket = inject(BasketService);
  protected readonly items = this.basket.items;
  private readonly _uikAppContextHandler = inject(UikAppContextHandler);

  ngOnInit(): void {
    this._uikAppContextHandler.setAppContext({
      applicationName: 'ZBL Industries',
      title: 'Your Basket'
    });
  }
}
