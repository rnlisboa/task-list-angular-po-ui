import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  PoDialogService,
  PoModalComponent,
  PoTableAction,
  PoTableColumn,
  PoTableComponent,
  PoNotificationService,
  PoTableModule,
} from '@po-ui/ng-components';
import { TableListComponent } from './table-list/table-list.component';

@NgModule({
  declarations: [],
  imports: [CommonModule, PoTableModule, TableListComponent],
})
export class ListaTarefasModule {}
