import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthLayoutComponent } from './core/layouts/auth-layout/auth-layout.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, AuthLayoutComponent],
  template: `<router-outlet></router-outlet>`,
})
export class App {
  protected readonly title = signal('devseniorInventory');
}
  