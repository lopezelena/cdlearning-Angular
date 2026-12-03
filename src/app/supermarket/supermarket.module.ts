import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SupermarketRoutingModule } from './supermarket-routing.module';
import { SupermarketHomeComponent } from './supermarket-home/supermarket-home.component';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';


import { SupermarketNewComponent } from './supermarket-new/supermarket-new.component';
import { SupermarketDetailComponent } from './supermarket-detail/supermarket-detail.component';



@NgModule({
  declarations: [
    SupermarketHomeComponent,
    SupermarketNewComponent,
    SupermarketDetailComponent
  ],
  imports: [
    CommonModule,
    SupermarketRoutingModule,
    MatTableModule,
    MatButtonModule,
    MatFormFieldModule,
    FormsModule,
    MatInputModule,
    MatIconModule
  ]
})
export class SupermarketModule { }
