import {Component, HostBinding, inject, OnInit} from '@angular/core';
import {MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import {MatButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {Router} from '@angular/router';

@Component({
  selector: 'app-payment-dialog',
  standalone: true,
  imports: [MatDialogModule, MatProgressSpinnerModule, MatButton, MatIcon],
  templateUrl: './payment-dialog.component.html'
})
export class PaymentDialogComponent implements OnInit {
  @HostBinding('class') class = 'app-payment-dialog';

  private readonly _dialogRef = inject(MatDialogRef<PaymentDialogComponent>);
  private readonly _router = inject(Router);
  loading = true;

  ngOnInit(): void {
    setTimeout(() => {
      this.loading = false;
    }, 3000)
  }

  goHome(): void {
    this._dialogRef.close(true);
    this._router.navigate(['/']);
  }

}
