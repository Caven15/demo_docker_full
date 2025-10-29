import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Book } from '../../models/book.model';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private _apiUrl = 'http://192.168.50.189:5000/api/books'

  constructor(private _http : HttpClient){}

  getbooks():Observable<Book[]> {
    return this._http.get<Book[]>(this._apiUrl);
  }
}
