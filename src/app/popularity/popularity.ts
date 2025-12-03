import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PopularityData } from '../popularity-data';

@Component({
  selector: 'app-popularity',
  imports: [],
  templateUrl: './popularity.html',
  styleUrl: './popularity.scss',
})
export class Popularity {
  popularityInfo: PopularityData[] = [];

  constructor(http: HttpClient) {
    http.get<PopularityData[]>('http://localhost:5231/api/Popularity').subscribe((result) => {
      this.popularityInfo = result;
    });
  }
}
