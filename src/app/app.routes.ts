import { Routes } from '@angular/router';
import { One } from './one/one';
import { Two } from './two/two';

export const routes: Routes = [
  {
    path: "",
    component: One,
  },
  {
    path: "two",
    component: Two,
  }
];
