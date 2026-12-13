import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  input,
  signal,
  viewChild,
} from '@angular/core';

export interface CarouselImage {
  src: string;
  alt: string;
}

@Component({
  selector: 'app-product-carousel',
  templateUrl: './product-carousel.html',
  styleUrl: './product-carousel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCarousel {
  readonly images = input.required<CarouselImage[]>();
  readonly label = input('Product images');

  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  protected readonly activeIndex = signal(0);
  protected readonly hasMultiple = computed(() => this.images().length > 1);

  /** Keeps the dots in sync with native swipe / scroll. */
  protected onScroll(): void {
    const el = this.track().nativeElement;
    this.activeIndex.set(Math.round(el.scrollLeft / el.clientWidth));
  }

  protected next(): void {
    this.goTo(this.activeIndex() + 1);
  }

  protected previous(): void {
    this.goTo(this.activeIndex() - 1);
  }

  protected goTo(index: number): void {
    const count = this.images().length;
    const target = (index + count) % count; // wraps around at both ends
    const el = this.track().nativeElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    el.scrollTo({
      left: target * el.clientWidth,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }
}
