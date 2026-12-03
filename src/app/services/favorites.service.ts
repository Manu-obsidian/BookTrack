
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { OpenLibraryDoc } from './open-library';

@Injectable({
  providedIn: 'root',
})
export class FavoritesService {
  private readonly storageKey = 'booktrack-favorites';

  private favoritesSubject = new BehaviorSubject<OpenLibraryDoc[]>(
    this.readStorage()
  );

  favorites$ = this.favoritesSubject.asObservable();

  getFavorites(): OpenLibraryDoc[] {
    return this.favoritesSubject.value;
  }

  addFavorite(book: OpenLibraryDoc): void {
    const favorites = this.getFavorites();

    if (favorites.some(favorite => this.isSameBook(favorite, book))) {
      return;
    }

    this.saveFavorites([...favorites, book]);
  }

  removeFavorite(book: OpenLibraryDoc): void {
    const favorites = this.getFavorites().filter(
      favorite => !this.isSameBook(favorite, book)
    );

    this.saveFavorites(favorites);
  }

  isFavorite(book: OpenLibraryDoc): boolean {
    return this.getFavorites().some(
      favorite => this.isSameBook(favorite, book)
    );
  }

  private readStorage(): OpenLibraryDoc[] {
    const stored = localStorage.getItem(this.storageKey);

    if (!stored) return [];

    try {
      return JSON.parse(stored) as OpenLibraryDoc[];
    } catch {
      return [];
    }
  }

  private saveFavorites(favorites: OpenLibraryDoc[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(favorites));
    this.favoritesSubject.next(favorites);
  }

  private isSameBook(a: OpenLibraryDoc, b: OpenLibraryDoc): boolean {
    return (
      a.title === b.title &&
      a.first_publish_year === b.first_publish_year &&
      JSON.stringify(a.author_name ?? []) === JSON.stringify(b.author_name ?? [])
    );
  }
}
