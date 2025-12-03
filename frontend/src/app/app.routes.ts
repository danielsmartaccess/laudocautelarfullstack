import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { LaudoListPage } from './features/laudos/pages/list/laudo-list.page';
import { LaudoFormPage } from './features/laudos/pages/form/laudo-form.page';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'laudos' },
      { path: 'laudos', component: LaudoListPage },
      { path: 'laudos/novo', component: LaudoFormPage },
      { path: 'laudos/:id', component: LaudoFormPage }
    ]
  },
  { path: '**', redirectTo: 'laudos' }
];
