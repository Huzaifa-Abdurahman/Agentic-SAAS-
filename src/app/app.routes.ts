// app-routing.module.ts
// Add this to your existing Angular routing file

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Import your page components
import { HomeComponent } from './home/home';
import { AgentsComponent } from './agents/agents';
import { WorkflowsComponent } from './workflows/workflows';
import { Shop } from './shop/shop';
import { Conatct } from './conatct/conatct';
import { Login } from './login/login';
import { register } from 'module';
import { Register } from './register/register';
import { Notfound } from './notfound/notfound';
import { Test } from './test/test';
export const routes: Routes = [
  { path: '', component: HomeComponent }, // Home page route
  { path: 'home', redirectTo: '', pathMatch: 'full' }, // Redirect /home to /
  { path: 'agents', component: AgentsComponent }, // Agents page
  { path: 'workflows', component: WorkflowsComponent }, // Workflows page
  { path: 'shop', component: Shop },
  { path: 'conatct', component: Conatct },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'test', component: Test },
  { path: '**', component: Notfound },

  // Shop page
  { path: '**', redirectTo: '' }, // Wildcard - redirect to home
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
