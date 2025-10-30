import { Component, signal } from '@angular/core';
import {
  PoButtonModule,
  PoFieldModule,
  PoSelectOption,
} from '@po-ui/ng-components';
import { v4 as uuidv4 } from 'uuid';
import { FormGroup } from '@angular/forms';
import IListItem from '../../interfaces/IListItem.interface';
import { TableListComponent } from '../table-list/table-list.component';

@Component({
  selector: 'app-home',

  imports: [PoFieldModule, PoButtonModule, TableListComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.less',
})
export class HomeComponent {
  public titulo = signal('');
  public categoriaItem = signal('');
  public descricao = signal('');

  #setListItems = signal<IListItem[]>(this.#parseItems());
  getListItems = this.#setListItems.asReadonly();

  readonly categorias: Array<PoSelectOption> = [
    { label: 'Suporte', value: 'Suporte' },
    { label: 'Melhoria', value: 'melhoria' },
    { label: 'Correção', value: 'correcao' },
    { label: 'Análise', value: 'analise' },
  ];

  #parseItems(): IListItem[] {
    return JSON.parse(localStorage.getItem('@my-list') || '[]');
  }

  public addItem() {
    const currentDate = new Date();
    const id = this.getNewUUID();

    if (this.categoriaItem() === '') {
      // erro
    }
    const newItem: IListItem = {
      id,
      titulo: this.titulo(),
      categoria: this.categoriaItem(),
      descricao: this.descricao(),
    };

    this.setNewItem(newItem);
  }

  getNewUUID() {
    return uuidv4();
  }

  setNewItem(item: IListItem) {
    const items = this.#parseItems();
    const alreadyExists = items.find((exists) => exists.id === item.id);

    if (!alreadyExists) {
      items.push(item);
      localStorage.setItem('@my-list', JSON.stringify(items));
    }
  }

  onSelectChange(categoria: string) {
    this.categoriaItem.set(categoria);
  }
}
