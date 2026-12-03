import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SupermarketHomeComponent } from './supermarket-home/supermarket-home.component';
import { SupermarketNewComponent } from './supermarket-new/supermarket-new.component';
import { SupermarketDetailComponent } from './supermarket-detail/supermarket-detail.component';

const routes: Routes = [
  { path: '', component: SupermarketHomeComponent },
  { path: 'add', component: SupermarketNewComponent },
  { path: ':id', component: SupermarketDetailComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SupermarketRoutingModule { }
