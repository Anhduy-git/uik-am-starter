import {Component, inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {Car} from '../../shared/car';
import {DatePipe} from '@angular/common';
import {MatOption} from '@angular/material/core';
import {MatSelect} from '@angular/material/select';
import {BasketService} from '../../../basket/shared/basket.service';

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
  ],
  templateUrl: './car-info-dialog.component.html',
})
export class CarInfoDialogComponent {
  readonly car = inject<Car>(MAT_DIALOG_DATA);
  private readonly basketService = inject(BasketService);
  private readonly dialogRef = inject(MatDialogRef<CarInfoDialogComponent>);

  quantity = 1;
  readonly quantities = [1, 2, 3, 4, 5, 10];

  addToCart() {
    this.basketService.add(this.car, this.quantity);
    this.dialogRef.close();
  }
}
