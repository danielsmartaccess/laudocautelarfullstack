import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

/**
 * Tela de login do Trabalho 2.
 * Utiliza Reactive Forms para aplicar validações e estados de forma clara.
 */
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  readonly form: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private notifier: NotificationService
  ) {
    this.form = this.buildForm();
  }

  private buildForm() {
    return this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  get emailControl() {
    return this.form.get('email');
  }

  get senhaControl() {
    return this.form.get('senha');
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    const { email, senha } = this.form.getRawValue();
    this.authService.login(email!, senha!).subscribe({
      next: () => {
        this.notifier.success('Bem-vindo de volta!');
        this.router.navigate(['/']);
      },
      error: () => this.notifier.error('Credenciais inválidas'),
      complete: () => (this.loading = false)
    });
  }
}
