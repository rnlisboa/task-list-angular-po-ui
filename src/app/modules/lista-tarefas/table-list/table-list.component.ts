import { AfterViewInit, Component, ViewChild, OnInit } from '@angular/core';
import {
  PoDialogService,
  PoModalComponent,
  PoTableAction,
  PoTableColumn,
  PoTableComponent,
  PoNotificationService,
  PoTableModule,
} from '@po-ui/ng-components';

@Component({
  selector: 'app-table-list',
  standalone: true,
  imports: [PoTableModule],
  templateUrl: './table-list.component.html',
  styleUrl: './table-list.component.less',
})
export class TableListComponent {
  actions: Array<PoTableAction> = [
    {
      action: this.discount.bind(this),
      icon: 'an an-currency-circle-dollar',
      label: 'Apply Discount',
      disabled: this.validateDiscount.bind(this),
    },
    { action: this.details.bind(this), icon: 'an an-info', label: 'Details' },
    {
      action: this.remove.bind(this),
      icon: 'po-icon an an-trash',
      label: 'Remove',
    },
  ];
  columns: Array<PoTableColumn> = [];
  columnsDefault: Array<PoTableColumn> = [];
  detail: any;
  items: Array<any> = [];
  total: number = 0;
  totalExpanded = 0;
  initialColumns: Array<any> = [];

  constructor(
    private poNotification: PoNotificationService,
    private poDialog: PoDialogService
  ) {}

  ngOnInit(): void {}

  ngAfterViewInit(): void {}

  sortFunction(a: any, b: any) {}

  addToCart() {}

  confirmItems(selectedItems: Array<any>) {}

  collapseAll() {}

  decreaseTotal(row: any) {}

  deleteItems(items: Array<any>) {
    this.items = items;
  }

  details(item: any) {}

  remove(item: { [key: string]: any }) {}

  discount(item: any) {}

  expandAll() {}

  onCollapseDetail() {
    this.totalExpanded -= 1;
    this.totalExpanded = this.totalExpanded < 0 ? 0 : this.totalExpanded;
  }

  onExpandDetail() {
    this.totalExpanded += 1;
  }

  sumTotal(row: any) {
    if (row.value) {
      this.total += row.value;
    }
  }

  restoreColumn() {
    this.columns = this.columnsDefault;
  }

  changeColumnVisible(event: any) {
    localStorage.setItem('initial-columns', event);
  }

  private getDescription(item: any) {
    return `Airfare to ${item.destination} - ${item.initials}`;
  }

  private validateDiscount(item: any) {
    return item.disableDiscount;
  }
}
