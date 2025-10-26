import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Browse } from './pages/browse/browse';

export const routes: Routes = [
  {
    path:"login",
    component:Login
  },
  {
    path:"browse",
    component:Browse

  },
  {
    path:"**",
    redirectTo:"login"
  }
];
