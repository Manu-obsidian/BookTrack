
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

import { FavoritesService } from '../services/favorites.service';
import {
  OpenLibraryService,
  type OpenLibraryDoc,
} from '../services/open-library';

import { BookCardDirective } from '../directives/book-card.directive';
import { FavoriteHighlightDirective } from '../directives/favorite-highlight.directive';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.page.html',
  styleUrls: ['./favorites.page.scss'],
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    BookCardDirective,
    FavoriteHighlightDirective,
  ],
})
export class FavoritesPage implements OnInit, OnDestroy {
  private favoritesService = inject(FavoritesService);
  private openLibrary = inject(OpenLibraryService);

  favorites: OpenLibraryDoc[] = this.favoritesService.getFavorites();

  private favoritesSubscription?: Subscription;

  ngOnInit(): void {
    this.favoritesSubscription = this.favoritesService.favorites$.subscribe(
      (favorites) => {
        this.favorites = favorites;
      }
    );
  }

  ngOnDestroy(): void {
    this.favoritesSubscription?.unsubscribe();
  }

  // Atualiza os favoritos sempre que a página é aberta
  ionViewWillEnter(): void {
    this.loadFavorites();
  }

  // Recupera os livros salvos no localStorage
  loadFavorites(): void {
    this.favorites = this.favoritesService.getFavorites();
  }

  // Remove um livro dos favoritos
  removeFavorite(book: OpenLibraryDoc): void {
    this.favoritesService.removeFavorite(book);
  }

  // Recupera a capa do livro
  cover(coverId?: number): string | null {
    return this.openLibrary.getCoverUrl(coverId, 'M');
  }
}
