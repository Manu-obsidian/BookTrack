
import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

/**
 * Diretiva personalizada responsável pelo efeito visual
 * dos cards de livros, adicionando elevação e sombra
 * quando o usuário passa o mouse sobre eles.
 *
 * Atende ao requisito 5: primeira diretiva personalizada. :]
 */
@Directive({
  selector: '[appBookCard]',
  standalone: true,
})
export class BookCardDirective {

  constructor(
    private element: ElementRef,
    private renderer: Renderer2
  ) {}

  // Executa quando o mouse entra no elemento
  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.renderer.setStyle(this.element.nativeElement, 'transform', 'translateY(-5px)');
    this.renderer.setStyle(this.element.nativeElement, 'box-shadow', '0 8px 18px rgba(48, 37, 31, 0.15)');
    this.renderer.setStyle(this.element.nativeElement, 'transition', 'all 0.3s ease');
  }

  // Executa quando o mouse sai do elemento
  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.renderer.setStyle(this.element.nativeElement, 'transform', 'translateY(0)');
    this.renderer.setStyle(this.element.nativeElement, 'box-shadow', 'none');
  }
}
