import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './core/layouts/auth-layout/auth-layout.component';
import { Login } from './core/features/auth/login/login-auth.component';
import { Register } from './core/features/auth/register/register-auth.component';
import { MainLayoutComponent } from './core/layouts/main-layout/main-layout.component';

export const routes: Routes = [
    {
        path: '',
        component: AuthLayoutComponent,
        children: [
            {
                path: '',
                redirectTo: 'login',
                pathMatch: 'full'
            },
            {          
                path: 'login',
                component: Login      
            },
            {
                path: 'register',
                component: Register
            }
        ]
    },
    {
        path: '',
        component: MainLayoutComponent,
        children: [
            {path: 'home', component: MainLayoutComponent}
        ]
    }
];
