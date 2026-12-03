
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';
import { catchError, forkJoin, of } from 'rxjs';

import { AuthorsPipe } from '../pipes/authors.pipe';
import { TruncatePipe } from '../pipes/truncate.pipe';
import { OpenLibraryService, type OpenLibraryDoc } from '../services/open-library';
import { FavoritesService } from '../services/favorites.service';

@Component({
  selector: 'app-details',
  templateUrl: './details.page.html',
  styleUrls: ['./details.page.scss'],
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    RouterLink,
    AuthorsPipe,
    TruncatePipe,
  ],
})
export class DetailsPage implements OnInit {
  private route = inject(ActivatedRoute);
  private api = inject(OpenLibraryService);
  private favorites = inject(FavoritesService);

  book?: OpenLibraryDoc;
  description = '';
  category = '';
  loading = false;
  error = false;
  expanded = false;
  private version = 0;

  
  private firstEnter = true;

  ngOnInit(): void {
    this.load();
  }

  ionViewWillEnter(): void {
    if (this.firstEnter) {
      this.firstEnter = false;
      return;
    }

    this.load();
  }

  load(): void {
    const version = ++this.version;
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    const key = `/works/${id}`;

    this.error = false;
    this.expanded = false;
    this.description = '';
    this.category = '';

    const stateBook = history.state?.book as OpenLibraryDoc | undefined;

    this.book =
      stateBook?.key === key
        ? stateBook
        : this.favorites.getFavorites().find(b => b.key === key);

    if (!/^OL\d+W$/.test(id)) {
      this.error = true;
      this.loading = false;
      return;
    }

    this.loading = true;

    this.api.getBookDetails(key).subscribe({
      next: work => {
        if (version !== this.version) return;

        const previous = this.book;

        this.book = {
          ...previous,
          key,
          title: work.title,
          cover_i:
            previous?.cover_i ?? work.covers?.find(c => c > 0),
          first_publish_year:
            previous?.first_publish_year ?? this.year(work.first_publish_date),
        };

        this.description =
          typeof work.description === 'string'
            ? work.description
            : work.description?.value ?? '';

        this.category = work.subjects?.[0] ?? '';
        this.loading = false;

        if (!this.book.author_name?.length && work.authors?.length) {
          forkJoin(
            work.authors.slice(0, 10).map(a =>
              this.api.getAuthor(a.author.key).pipe(
                catchError(() => of({ name: '' }))
              )
            )
          ).subscribe(authors => {
            if (version === this.version && this.book) {
              this.book = {
                ...this.book,
                author_name: authors.map(a => a.name).filter(Boolean),
              };
            }
          });
        }
      },
      error: () => {
        if (version === this.version) {
          this.loading = false;
          this.error = true;
        }
      },
    });
  }

  private year(value?: string): number | undefined {
    const match = value?.match(/\b\d{4}\b/);
    return match ? Number(match[0]) : undefined;
  }

  cover(): string {
    return (
      this.api.getCoverUrl(this.book?.cover_i, 'L') ??
      'assets/images/capa-indisponivel.png'
    );
  }

  isFavorite(): boolean {
    return !!this.book && this.favorites.isFavorite(this.book);
  }

  toggleFavorite(): void {
    if (!this.book) return;

    if (this.isFavorite()) {
      this.favorites.removeFavorite(this.book);
    } else {
      this.favorites.addFavorite(this.book);
    }
  }
}
