import {
  Component,
  OnInit,
  signal,
  HostListener,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero implements OnInit {
  isLoaded = signal(false);
  isOverlayHidden = signal(false);
  scrollY = signal(0);

  ngOnInit() {
    // Fallback: even if video takes long to load, reveal UI after 2s
    setTimeout(() => {
      if (!this.isLoaded()) this.isLoaded.set(true);
    }, 2000);
    setTimeout(() => this.isOverlayHidden.set(true), 2600);
  }

  /** Called when video data is ready */
  onVideoLoaded() {
    this.isLoaded.set(true);
    setTimeout(() => this.isOverlayHidden.set(true), 600);
  }

  @HostListener('window:scroll')
  onScroll() {
    this.scrollY.set(window.scrollY);
  }

  get parallaxOffset(): number {
    return this.scrollY() * 0.35;
  }

  get contentOpacity(): number {
    const fade = 1 - this.scrollY() / 600;
    return Math.max(0, Math.min(1, fade));
  }
}
