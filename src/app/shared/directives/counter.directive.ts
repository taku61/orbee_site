import {
  Directive,
  ElementRef,
  Input,
  OnInit,
  OnDestroy,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[appCounter]',
  standalone: true,
})
export class CounterDirective implements OnInit, OnDestroy {
  @Input('appCounter') targetValue = 0;
  @Input() counterDuration = 2000;
  @Input() counterSuffix = '';

  private observer?: IntersectionObserver;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit() {
    this.el.nativeElement.textContent = '0' + this.counterSuffix;

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.animate();
            this.observer?.unobserve(this.el.nativeElement);
          }
        });
      },
      { threshold: 0.3 }
    );

    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }

  private animate() {
    const steps = 60;
    const increment = this.targetValue / steps;
    const interval = this.counterDuration / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= this.targetValue) {
        this.el.nativeElement.textContent =
          this.targetValue.toLocaleString() + this.counterSuffix;
        clearInterval(timer);
      } else {
        this.el.nativeElement.textContent =
          Math.floor(current).toLocaleString() + this.counterSuffix;
      }
    }, interval);
  }
}
