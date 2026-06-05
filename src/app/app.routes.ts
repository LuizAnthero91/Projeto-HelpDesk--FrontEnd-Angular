import { Routes } from '@angular/router';
import { LayoutComponent } from './core/layout/layout.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { ChamadoListComponent } from './features/chamados/chamado-list/chamado-list.component';
import { ChamadoCreateComponent } from './features/chamados/chamado-create/chamado-create.component';
import { ChamadoDetailComponent } from './features/chamados/chamado-detail/chamado-detail.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'chamados', component: ChamadoListComponent },
      { path: 'chamados/novo', component: ChamadoCreateComponent },
      { path: 'chamados/:id', component: ChamadoDetailComponent }
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
