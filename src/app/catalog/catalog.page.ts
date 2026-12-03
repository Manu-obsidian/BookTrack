
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular/lazy';

import { type OpenLibraryDoc, OpenLibraryService } from '../services/open-library';
import { FavoritesService } from '../services/favorites.service';
import { BookCardDirective } from '../directives/book-card.directive';
import { FavoriteHighlightDirective } from '../directives/favorite-highlight.directive';

@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.page.html',
  styleUrls: ['./catalog.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BookCardDirective,
    FavoriteHighlightDirective,
  ],
})
export class CatalogPage {
  private router = inject(Router);
  private openLibrary = inject(OpenLibraryService);
  private favoritesService = inject(FavoritesService);

  searchTerm = '';
  books: OpenLibraryDoc[] = [];
  loading = false;
  hasSearched = false;
  searchError = false;
  private searchVersion = 0;

  search(): void {
    const term = this.searchTerm.trim();
    const version = ++this.searchVersion;

    this.searchError = false;

    if (!term) {
      this.books = [];
      this.loading = false;
      this.hasSearched = false;
      return;
    }

    this.loading = true;
    this.hasSearched = true;

    this.openLibrary.searchBooks(term).subscribe({
      next: (res) => {
        if (version !== this.searchVersion) return;

        this.books = res.docs.slice(0, 20);
        this.loading = false;
      },
      error: () => {
        if (version !== this.searchVersion) return;

        this.searchError = true;
        this.books = [];
        this.loading = false;
      },
    });
  }

  openDetails(book: OpenLibraryDoc): void {
    void this.router.navigate(
      ['/details', book.key.split('/').pop()],
      { state: { book } }
    );
  }

  cover(coverId?: number): string | null {
    return this.openLibrary.getCoverUrl(coverId, 'M');
  }

  isFavorite(book: OpenLibraryDoc): boolean {
    return this.favoritesService.isFavorite(book);
  }

  toggleFavorite(book: OpenLibraryDoc): void {
    if (this.isFavorite(book)) {
      this.favoritesService.removeFavorite(book);
    } else {
      this.favoritesService.addFavorite(book);
    }
  }
}
