import { Component } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AudiobookData } from './audiobook-data';
import { environment } from '../../environments/environment';
import { RouterLink } from '@angular/router';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-audiobook',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './audiobook.html',
  styleUrl: './audiobook.scss'
})



export class Audiobook {

  audiobook: any;
  audiobooks$: Observable<AudiobookData[]>;

  constructor(http: HttpClient) {
    const token = localStorage.getItem('auth_token');

    const headers = token ? new HttpHeaders().set('Authorization', `Bearer ${token}`) : undefined;

    this.audiobooks$ = http.get<AudiobookData[]>(environment.apiUrl + 'api/audiobooks/', { headers });
  }
}
