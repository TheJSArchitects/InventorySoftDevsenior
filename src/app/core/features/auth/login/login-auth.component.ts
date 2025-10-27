import { Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login-auth.component.html',
  styleUrls: ['./login-auth.component.css'],
})
export class Login {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;
      const userData = localStorage.getItem('user');
      if (userData) {
        const user = JSON.parse(userData);
        if (user.email === email && user.password === password) {
          alert('Inicio de sesión exitoso 🎉');
          this.router.navigate(['/home']);
        } else {
          alert('Credenciales incorrectas');
        }
      } else {
        alert('No existe ningún usuario registrado.');
      }
    }
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
