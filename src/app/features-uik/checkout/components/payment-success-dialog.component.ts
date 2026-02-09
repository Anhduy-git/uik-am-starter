import { Component, inject } from '@angular/core';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-payment-success-dialog',
  standalone: true,
  imports: [
    MatDialogModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './payment-success-dialog.component.html'
})
export class PaymentSuccessDialogComponent {
  private readonly dialogRef = inject(MatDialogRef<PaymentSuccessDialogComponent>);
  private readonly router = inject(Router);

  goHome(): void {
    this.dialogRef.close();
    this.router.navigate(['/']);
  }
}
