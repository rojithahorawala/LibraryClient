import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BookData } from '../book-data';

@Component({
  selector: 'app-weather',
  imports: [],
  templateUrl: './weather.html',
  styleUrl: './weather.scss',
})
export class Weather {
  bookInfo: BookData[] = [];

  constructor(http: HttpClient) {
    http.get<BookData[]>('http://localhost:5231/WeatherForecast').subscribe((result) => {
      this.bookInfo = result;
    });
  }
}
