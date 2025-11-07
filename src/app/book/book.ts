import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { BookData } from './book-data';
import { environment } from '../../environments/environment.development';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-book',
  imports: [RouterLink],
  templateUrl: './book.html',
  styleUrl: './book.scss',
})
export class Book {
  books: BookData[] = [];
  constructor(http: HttpClient) {
    http.get<BookData[]>(environment.apiUrl + 'api/books/').subscribe((result) => {
      this.books = result;
    });
  }
}
