import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Weather } from './weather/weather';
import { City } from './city/city';
import { Country } from './country/country';
import { Book } from './book/book';
import { Audiobook } from './audiobook/audiobook';
import { Inventory } from './inventory/inventory';
import { Popularity } from './popularity/popularity';
import { Login } from './auth/login';

export const routes: Routes = [
  { path: '', component: Popularity, pathMatch: 'full' },
  { path: 'weather', component: Weather },
  { path: 'city', component: City },
  { path: 'country', component: Country },
  { path: 'book', component: Book },
  { path: 'audiobook', component: Audiobook },
  { path: 'inventory/:id', component: Inventory },
  { path: 'popularity', component: Popularity },
  { path: 'popularity/:id', component: Popularity },
  { path: 'login', component: Login },
];
