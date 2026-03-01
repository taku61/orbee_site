import {
  Component,
  OnInit,
  OnDestroy,
  signal,
  ElementRef,
  ViewChild,
  AfterViewInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About implements AfterViewInit, OnDestroy {
  targetNumber = signal(37);
  currentNumber = signal(0);
  isVisible = signal(false);
  private observer?: IntersectionObserver;

  @ViewChild('counterSection') counterSection!: ElementRef;

  ngAfterViewInit() {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.isVisible()) {
            this.isVisible.set(true);
            this.animateCounter();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (this.counterSection) {
      this.observer.observe(this.counterSection.nativeElement);
    }
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }

  private animateCounter() {
    const target = this.targetNumber();
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const interval = duration / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        this.currentNumber.set(target);
        clearInterval(timer);
      } else {
        this.currentNumber.set(Math.floor(current));
      }
    }, interval);
  }
}
