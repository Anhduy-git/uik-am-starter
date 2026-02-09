import {Component, inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {CurrencyPipe, DatePipe} from '@angular/common';
import {MatOption} from '@angular/material/core';
import {MatSelect} from '@angular/material/select';
import {BasketService} from '../../../basket/shared/basket.service';
import {Product} from '../../shared/product';

@Component({
  selector: 'app-car-info-dialog',
  standalone: true,
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatChipsModule,
    MatIconModule,
    MatDividerModule,
    MatFormFieldModule,
    MatInputModule,
    DatePipe,
    MatOption,
    MatSelect,
    CurrencyPipe,
  ],
  templateUrl: './product-info-dialog.component.html',
})
export class ProductInfoDialogComponent {
  protected readonly product = inject<Product>(MAT_DIALOG_DATA);
  private readonly _basketService = inject(BasketService);
  private readonly _dialogRef = inject(MatDialogRef<ProductInfoDialogComponent>);

  quantity = 1;
  protected readonly quantities = [1, 2, 3, 4, 5, 10];

  addToCart() {
    this._basketService.add(this.product, this.quantity);
    this._dialogRef.close();
  }

  onClose(): void {
    this._dialogRef.close();
  }
}
