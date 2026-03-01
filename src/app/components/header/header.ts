import { Component, HostListener, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { LOGO_IMAGES } from '../../shared/image-assets';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  isScrolled = signal(false);
  isMobileMenuOpen = signal(false);
  activeDropdown = signal<string | null>(null);

  /** Pages that start with a light background (no dark hero image) */
  private lightPages = signal(false);

  /** Header should use dark text when scrolled OR on light-bg pages */
  isDark = computed(() => this.isScrolled() || this.lightPages());

  /** ロゴ画像パス（横長: アイコン + テキスト） */
  logoSrc = LOGO_IMAGES.fullDark;

  constructor(private router: Router) {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        const url = e.urlAfterRedirects;
        // Pages without a dark hero — header text must be dark from the start
        this.lightPages.set(
          url.startsWith('/about') || url.startsWith('/contact')
        );
      });
  }

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled.set(window.scrollY > 50);
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen.update((v) => !v);
  }

  openDropdown(name: string) {
    this.activeDropdown.set(name);
  }

  closeDropdown() {
    this.activeDropdown.set(null);
  }
}
