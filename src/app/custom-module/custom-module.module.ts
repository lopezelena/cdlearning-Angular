import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomButtonComponent } from './custom-button/custom-button.component';
import { CustomPipePipe } from './custom-pipe.pipe';




@NgModule({
  declarations: [CustomButtonComponent, CustomPipePipe],
  imports: [
    CommonModule
  ],
  exports: [CustomButtonComponent, CustomPipePipe]
})
export class CustomModuleModule { }
