import { Routes } from '@angular/router';
import { Master } from './components/master/master';
import { Employee } from './components/employee/employee';
import { Clientcomp } from './components/clientcomp/clientcomp';
import { ClientProject } from './components/client-project/client-project';
import { Login } from './components/login/login';
import { Layout } from './components/layout/layout';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'master',
  },
  {
    path: 'login',
    component: Login,
  },
  
      {
        path: 'master',
        component: Master,
      },
      {
        path: 'employee',
        component: Employee,
      },
      {
        path: 'clientcomp',
        component: Clientcomp,
      },
      {
        path: 'client-project',
        component: ClientProject,
      },
    
  
];
