import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PopularityData } from '../popularity-data';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-popularity',
  imports: [AsyncPipe],
  templateUrl: './popularity.html',
  styleUrl: './popularity.scss',
})
export class Popularity {
  popular: any;
  popularityInfo$: Observable<PopularityData[]>;

  constructor(http: HttpClient) {
    this.popularityInfo$ = http.get<PopularityData[]>(environment.apiUrl + 'api/popularity/');
  }
}
