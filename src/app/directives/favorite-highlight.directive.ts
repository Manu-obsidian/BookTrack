
import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

/**
 * Diretiva responsável por destacar visualmente
 * os livros que estão marcados como favoritos.
 *
 * Atende ao requisito 5: segunda diretiva personalizada. 0 ^ 0)/
 */
@Directive({
  selector: '[appFavoriteHighlight]',
  standalone: true,
})
export class FavoriteHighlightDirective implements OnChanges {

  @Input() appFavoriteHighlight = false;

  constructor(
    private element: ElementRef,
    private renderer: Renderer2
  ) {}

  // Atualiza o destaque sempre que o valor mudar
  ngOnChanges(): void {
    if (this.appFavoriteHighlight) {
      this.renderer.setStyle(this.element.nativeElement, 'border', '2px solid #A47755');
      this.renderer.setStyle(this.element.nativeElement, 'background-color', '#F7F3EB');
      this.renderer.setStyle(this.element.nativeElement, 'border-radius', '12px');
    } else {
      this.renderer.removeStyle(this.element.nativeElement, 'border');
      this.renderer.removeStyle(this.element.nativeElement, 'background-color');
      this.renderer.removeStyle(this.element.nativeElement, 'border-radius');
    }
  }
}
 