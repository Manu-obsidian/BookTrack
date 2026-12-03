
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { Observable } from 'rxjs';

export interface OpenLibraryDoc {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
}

export interface OpenLibrarySearchResponse {
  docs: OpenLibraryDoc[];
}

export interface OpenLibraryWork {
  title: string;
  description?: string | { value: string };
  subjects?: string[];
  first_publish_date?: string;
}

@Injectable({
  providedIn: 'root',
})
export class OpenLibraryService {
  private http = inject(HttpClient);
  private readonly baseUrl = 'https://openlibrary.org';

  // Pesquisa livros na Open Library
  searchBooks(query: string): Observable<OpenLibrarySearchResponse> {
    const params = new HttpParams()
      .set('q', query)
      .set('limit', '20')
      .set('fields', 'key,title,author_name,first_publish_year,cover_i');

    return this.http.get<OpenLibrarySearchResponse>(
      `${this.baseUrl}/search.json`,
      { params }
    );
  }

  // Busca os detalhes de uma obra específica
  getBookDetails(key: string): Observable<OpenLibraryWork> {
    return this.http.get<OpenLibraryWork>(
      `${this.baseUrl}${key}.json`
    );
  }

  // Retorna o endereço da capa
  getCoverUrl(
    coverId?: number,
    size: 'S' | 'M' | 'L' = 'M'
  ): string | null {
    if (!coverId) return null;

    return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
  }
}
