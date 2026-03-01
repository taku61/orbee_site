import {
  Directive,
  ElementRef,
  Input,
  OnInit,
  OnDestroy,
} from '@angular/core';

@Directive({
  selector: '[appCountUp]',
  standalone: true,
})
export class CountUpDirective implements OnInit, OnDestroy {
  @Input('appCountUp') target = 0;
  @Input() countDuration = 2000;
  @Input() countPrefix = '';
  @Input() countSuffix = '';

  private observer?: IntersectionObserver;
  private hasAnimated = false;

  constructor(private el: ElementRef) {}

  ngOnInit() {
    // Show initial state as "0"
    this.el.nativeElement.textContent = this.countPrefix + '0' + this.countSuffix;

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.hasAnimated) {
            this.hasAnimated = true;
            this.animate();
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
    const start = 0;
    const end = this.target;
    const duration = this.countDuration;
    const startTime = performance.now();
    const isNegative = end < 0;
    const absEnd = Math.abs(end);

    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);

      const current = Math.round(eased * absEnd);
      const display = isNegative ? `-${current}` : `${current}`;

      this.el.nativeElement.textContent = this.countPrefix + display + this.countSuffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }
}
