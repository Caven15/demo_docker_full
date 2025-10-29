import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Book } from './models/book.model';
import { BookService } from './tools/services/book-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('frontAngular');
  books : Book[] = [];
  loading = false;
  errorMessage = '';

  constructor( private _bookS : BookService) {}

  ngOnInit(): void {
    this.loadBoooks();
  }

  loadBoooks(){
    this.loading = true;
    this.errorMessage = "";

    this._bookS.getbooks().subscribe({
      next : (data) => {
        this.books = data;
        this.loading = false;
      },
      error : (error) => {
        this.errorMessage = `erreur :${error}`
        this.loading = false;
      }
    })
  }
}
