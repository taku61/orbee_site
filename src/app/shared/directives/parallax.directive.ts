import {
  Directive,
  ElementRef,
  HostListener,
  Input,
  OnInit,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[appParallax]',
  standalone: true,
})
export class ParallaxDirective implements OnInit {
  @Input() parallaxSpeed = 0.3;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit() {
    this.renderer.setStyle(this.el.nativeElement, 'will-change', 'transform');
  }

  @HostListener('window:scroll')
  onScroll() {
    const scrolled = window.scrollY;
    const element = this.el.nativeElement;
    const rect = element.getBoundingClientRect();
    const elementTop = rect.top + scrolled;
    const offset = (scrolled - elementTop) * this.parallaxSpeed;

    if (rect.bottom > 0 && rect.top < window.innerHeight) {
      this.renderer.setStyle(
        element,
        'transform',
        `translate3d(0, ${offset}px, 0)`
      );
    }
  }
}
