import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  showPassword = false;
  accessUnavailable = false;
  readonly form;

  constructor(formBuilder: FormBuilder) {
    this.form = formBuilder.nonNullable.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  submit(): void {
    this.accessUnavailable = false;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    sessionStorage.removeItem('lc-helpdesk-authenticated');
    this.accessUnavailable = true;
  }
}
