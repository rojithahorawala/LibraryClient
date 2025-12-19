import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component } from '@angular/core';
import { BookData } from './book-data';
import { environment } from '../../environments/environment';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-book',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './book.html',
  styleUrl: './book.scss',
})

export class Book {
  book: any;
  books$: Observable<BookData[]>;

  constructor(http: HttpClient) {
    const token = localStorage.getItem('auth_token');

    const headers = token ? new HttpHeaders().set('Authorization', `Bearer ${token}`) : undefined;

    this.books$ = http.get<BookData[]>(environment.apiUrl + 'api/books/', { headers });
  }
}
