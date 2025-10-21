import { Routes } from '@angular/router';


import { PatientComponent } from './pages/patient-component/patient-component';
import { PatientEditComponent } from './pages/patient-component/patient-edit-component/patient-edit-component';
import { MedicComponent } from './pages/medic-component/medic-component';

import { ProductComponent } from './pages/product-component/product-component';
import { ProductEditComponent } from './pages/product-edit-component/product-edit-component';

export const routes: Routes = [
  // 🔹 Rutas existentes
  { path: '', redirectTo: 'patients', pathMatch: 'full' },
  { path: 'patients', component: PatientComponent },
  { path: 'patients/new', component: PatientEditComponent },
  { path: 'patients/edit/:id', component: PatientEditComponent },
  { path: 'medics', component: MedicComponent },

  // 🔹 RUTAS NUEVAS DE PRODUCTO
  { path: 'products', component: ProductComponent },
  { path: 'products/new', component: ProductEditComponent },
  { path: 'products/edit/:id', component: ProductEditComponent },

  // 🔹 Cualquier ruta desconocida redirige a patients
  { path: '**', redirectTo: 'patients' }
];
