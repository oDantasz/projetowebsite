import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SearchService {

  private searchTermSubject = new BehaviorSubject<string>('');

  searchTerm = this.searchTermSubject.asObservable();

  updateSearch(term: string) {
    this.searchTermSubject.next(term);
  }
}