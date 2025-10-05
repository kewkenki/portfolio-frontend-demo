import { Directive, ElementRef, OnDestroy } from '@angular/core';

@Directive({
  selector: '[appRevealOnScroll]',
  standalone: true,
  exportAs: 'reveal'
})
export class RevealOnScrollDirective implements OnDestroy {
  isVisible = false;

  private readonly observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          this.isVisible = true;
          this.observer.disconnect();
        }
      });
    },
    {
      threshold: 0.2,
      rootMargin: '0px 0px -80px 0px',
    }
  );

  constructor(private readonly elementRef: ElementRef<HTMLElement>) {
    this.observer.observe(this.elementRef.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer.disconnect();
  }
}
