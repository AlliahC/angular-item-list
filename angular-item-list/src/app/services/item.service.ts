import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Item } from '../models/item.model';

/**
 * ItemService simulates an API call to fetch a list of items.
 * In a real application, this would use HttpClient to call a backend endpoint.
 */
@Injectable({
  providedIn: 'root'
})
export class ItemService {
  private readonly items: Item[] = [
    { id: 1, name: 'Laptop', description: 'A portable computer for work and play.' },
    { id: 2, name: 'Headphones', description: 'Noise-cancelling over-ear headphones.' },
    { id: 3, name: 'Coffee Mug', description: 'Ceramic mug that keeps drinks warm all day.' },
    { id: 4, name: 'Notebook', description: 'A5 lined notebook, great for daily notes.' },
    { id: 5, name: 'Backpack', description: 'Water-resistant backpack with a laptop sleeve.' }
  ];

  // Toggle this to true to manually test the error-handling path.
  private readonly simulateFailure = false;

  getItems(): Observable<Item[]> {
    if (this.simulateFailure) {
      return throwError(
        () => new Error('Failed to fetch items. Please try again later.')
      ).pipe(delay(500));
    }

    return of(this.items).pipe(delay(500));
  }
}
