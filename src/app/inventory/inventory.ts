import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { Component } from '@angular/core';
import { InventoryData } from './inventory-data';

@Component({
  selector: 'app-inventory',
  imports: [],
  templateUrl: './inventory.html',
  styleUrl: './inventory.scss',
})
export class Inventory {
  book!: InventoryData;
  constructor(http: HttpClient) {
    http.get<InventoryData>(environment.apiUrl + 'api/Books/sumOfBooks/10').subscribe((result) => {
      this.book = result;
    });
  }
}
