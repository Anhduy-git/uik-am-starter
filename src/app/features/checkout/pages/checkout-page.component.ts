import {Component, HostBinding, inject} from '@angular/core';
import {MatButton} from '@angular/material/button';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatFormField, MatHint, MatInput, MatLabel} from '@angular/material/input';
import {MatCard} from '@angular/material/card';
import {PaymentSuccessDialogComponent} from '../components/payment-success-dialog.component';
import {PaymentProgressDialogComponent} from '../components/payment-progress-dialog.component';
import {MatDialog} from '@angular/material/dialog';
import {PageLayoutComponent} from '../../../layout/page-layout/page-layout.component';

@Component({
  selector: 'app-checkout-page',
  templateUrl: './checkout-page.component.html',
  imports: [
    MatInput,
    MatFormField,
    MatLabel,
    ReactiveFormsModule,
    MatCard,
    MatHint,
    MatButton,
    PageLayoutComponent

  ]
})
export class CheckoutPageComponent {
  @HostBinding('class') class = 'app-checkout-page';

  private readonly fb = inject(FormBuilder);
  private readonly dialog = inject(MatDialog);

  readonly form = this.fb.group({
    // Name
    fullName: ['', [Validators.required]],
    phone: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],

    // Delivery address
    address: ['', [Validators.required]],
    city: ['', [Validators.required]],
    zip: ['', [Validators.required]],
    country: ['', [Validators.required]],

    // Payment
    cardNumber: ['', [Validators.required]],
    expiry: ['', [Validators.required]],
    cvv: ['', [Validators.required]],
    cardHolder: ['', [Validators.required]],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const dialogConfig = {
      disableClose: true,
      width: '360px',
      maxWidth: '90vw'
    };

    const progressRef = this.dialog.open(PaymentProgressDialogComponent, dialogConfig);

    setTimeout(() => {
      progressRef.close();

      this.dialog.open(PaymentSuccessDialogComponent, dialogConfig
    );

    }, 3000);
  }
}
