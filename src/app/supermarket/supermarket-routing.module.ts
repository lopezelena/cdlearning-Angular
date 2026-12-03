import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SupermarketHomeComponent } from './supermarket-home/supermarket-home.component';
import { SupermarketAddComponent } from './supermarket-add/supermarket-add.component';

const routes: Routes = [
  { path: '', component: SupermarketHomeComponent },
  { path: 'add', component: SupermarketAddComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SupermarketRoutingModule { }
