import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AnotherComponentComponent } from './another-component/another-component.component';
import { ComponentTwoComponent } from './component-two/component-two.component';

const routes: Routes = [
  {path: '', component: AnotherComponentComponent},
  {path: 'customer', component: ComponentTwoComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AnotherModuleRoutingModule { }
