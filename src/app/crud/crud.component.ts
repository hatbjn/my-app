import { Component } from '@angular/core';

interface Item {
  id: number;
  name: string;
}

@Component({
  selector: 'app-crud',
  templateUrl: './crud.component.html',
  styleUrls: ['./crud.component.css']
})
export class CrudComponent {
  items: Item[] = [];
  nextId: number = 1;

  create() {
    const name = prompt('Enter item name:');
    if (name && name.trim()) {
      this.items.push({ id: this.nextId++,name: name.trim()});
    }
  }

  update(item: Item) {
    const newName = prompt('Edit item name:', item.name);
    if (newName && newName.trim()) {
      item.name = newName.trim();
    }
  }

  delete(id: number) {
    this.items = this.items.filter(item => item.id !==id);
  }

}
