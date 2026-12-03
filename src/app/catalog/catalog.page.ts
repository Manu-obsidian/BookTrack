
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
  private openLibrary = inject(OpenLibraryService);
  private favoritesService = inject(FavoritesService);

  searchTerm = '';
  books: OpenLibraryDoc[] = [];
  loading = false;
  hasSearched = false;

  // Busca livros na API
  search(): void {
    const term = this.searchTerm.trim();
    if (!term) return;

    this.loading = true;
    this.hasSearched = true;

    this.openLibrary.searchBooks(term).subscribe({
      next: (res) => {
        this.books = res.docs.slice(0, 20);
        this.loading = false;
      },
      error: () => {
        this.books = [];
        this.loading = false;
      },
    });
  }

  // Retorna o endereço da capa do livro
  cover(coverId?: number): string | null {
    return this.openLibrary.getCoverUrl(coverId, 'M');
  }

  // Verifica se o livro está nos favoritos
  isFavorite(book: OpenLibraryDoc): boolean {
    return this.favoritesService.isFavorite(book);
  }

  // Adiciona ou remove um livro dos favoritos
  toggleFavorite(book: OpenLibraryDoc): void {
    if (this.isFavorite(book)) {
      this.favoritesService.removeFavorite(book);
    } else {
      this.favoritesService.addFavorite(book);
    }
  }
}
