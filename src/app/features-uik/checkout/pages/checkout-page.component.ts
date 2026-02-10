import {Component, HostBinding, inject, OnInit} from '@angular/core';
import {MatButton} from '@angular/material/button';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatError, MatFormField, MatHint, MatInput, MatLabel} from '@angular/material/input';
import {MatCard} from '@angular/material/card';
import {PaymentDialogComponent} from '../components/payment-dialog.component';
import {MatDialog, MatDialogConfig} from '@angular/material/dialog';
import {PageLayoutComponent} from '../../../layout/page-layout/page-layout.component';
import {
  UIK_DIALOG_CONFIG_PRESETS,
  UikAppContextHandler,
  UikIntlTelInputComponent,
  UikValidators
} from '@visiativ/uik-am';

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
    PageLayoutComponent,
    UikIntlTelInputComponent,
    MatError

  ]
})
export class CheckoutPageComponent implements OnInit {
  @HostBinding('class') class = 'app-checkout-page';

  private readonly _fb = inject(FormBuilder);
  private readonly _dialog = inject(MatDialog);
  private readonly _uikAppContextHandler = inject(UikAppContextHandler);
  private readonly _dialogConfigPresets = inject(UIK_DIALOG_CONFIG_PRESETS);

  protected readonly telControl: FormControl;
  protected readonly formGroup: FormGroup;

  constructor() {
    this.telControl = new FormControl('+33 605-040-302', {
      validators: [UikValidators.telNumberValidator()],
      updateOn: 'blur'
    });
    this.formGroup = this._fb.group({
      // Name
      fullName: ['', [Validators.required]],
      phone: this.telControl,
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
  }

  ngOnInit(): void {
    this._uikAppContextHandler.setAppContext({
      applicationName: 'ZBL Industries',
      title: 'Checkout'
    });
  }

  openPaymentDialog(configPreset: MatDialogConfig<any>): void {
    this._dialog.open(PaymentDialogComponent, {
      ...configPreset,
    });
  }

  openSmallPaymentDialog = (): void => this.openPaymentDialog(this._dialogConfigPresets.small);
}
