import {
  Directive,
  ElementRef,
  Input,
  OnInit,
  OnDestroy,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[appScrollAnimate]',
  standalone: true,
})
export class ScrollAnimateDirective implements OnInit, OnDestroy {
  @Input('appScrollAnimate') animationType:
    | 'fade-up'
    | 'fade-down'
    | 'fade-left'
    | 'fade-right'
    | 'scale-in'
    | 'blur-in'
    | '' = 'fade-up';
  @Input() animateDelay = 0;
  @Input() animateThreshold = 0.15;
  @Input() animateDuration = 800;

  private observer?: IntersectionObserver;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit() {
    const type = this.animationType || 'fade-up';
    this.renderer.addClass(this.el.nativeElement, 'scroll-anim');
    this.renderer.addClass(this.el.nativeElement, `scroll-anim--${type}`);
    this.renderer.setStyle(
      this.el.nativeElement,
      'transitionDelay',
      `${this.animateDelay}ms`
    );
    this.renderer.setStyle(
      this.el.nativeElement,
      'transitionDuration',
      `${this.animateDuration}ms`
    );

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.renderer.addClass(this.el.nativeElement, 'scroll-anim--visible');
            this.observer?.unobserve(this.el.nativeElement);
          }
        });
      },
      { threshold: this.animateThreshold }
    );

    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
