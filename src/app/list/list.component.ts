import { Component } from '@angular/core';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent {
  items: string[] = ['Apple', 'Banana', 'Orange', 'Mango']; // ✅ property name is "items"
}