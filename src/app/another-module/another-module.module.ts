import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AnotherModuleRoutingModule } from './another-module-routing.module';
import { AnotherComponentComponent } from './another-component/another-component.component';
import { ComponentTwoComponent } from './component-two/component-two.component';


@NgModule({
  declarations: [
    AnotherComponentComponent,
    ComponentTwoComponent
  ],
  imports: [
    CommonModule,
    AnotherModuleRoutingModule
  ]
})
export class AnotherModuleModule { }
