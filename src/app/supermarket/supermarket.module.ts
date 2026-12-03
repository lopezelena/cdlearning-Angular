import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SupermarketRoutingModule } from './supermarket-routing.module';
import { SupermarketHomeComponent } from './supermarket-home/supermarket-home.component';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { SupermarketAddComponent } from './supermarket-add/supermarket-add.component';


@NgModule({
  declarations: [
    SupermarketHomeComponent,
    SupermarketAddComponent
  ],
  imports: [
    CommonModule,
    SupermarketRoutingModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule
  ]
})
export class SupermarketModule { }
