import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { InventoryData } from './inventory-data';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-inventory',
  imports: [RouterLink],
  templateUrl: './inventory.html',
  styleUrl: './inventory.scss',
})
export class Inventory implements OnInit {
  InventoryData!: InventoryData;
  booksData: InventoryData = {} as InventoryData;
  type: string = 'book';

  constructor(private http: HttpClient, private activeRoute: ActivatedRoute) {}
 
  ngOnInit(): void {
   
    const id = this.activeRoute.snapshot.paramMap.get('id');
    this.type = this.activeRoute.snapshot.queryParamMap.get('type') ?? 'book';

    this.http
      .get<InventoryData>(environment.apiUrl + `api/Books/inventory/${id}`)
      .subscribe(result => {
        this.booksData = result;
      });
  }

}
