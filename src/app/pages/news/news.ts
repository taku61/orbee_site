import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animate.directive';
import {
  NewsArticle,
  NEWS_CATEGORIES,
  ALL_NEWS,
  getCategoryLabel,
} from '../../shared/news-data';

@Component({
  selector: 'app-news-page',
  standalone: true,
  imports: [CommonModule, RouterLink, ScrollAnimateDirective],
  templateUrl: './news.html',
  styleUrl: './news.scss',
})
export class NewsPage {
  activeCategory = signal('all');
  categories = NEWS_CATEGORIES;
  allArticles: NewsArticle[] = ALL_NEWS;

  get filteredArticles(): NewsArticle[] {
    const cat = this.activeCategory();
    if (cat === 'all') return this.allArticles;
    return this.allArticles.filter((a) => a.category === cat);
  }

  get pickupArticles(): NewsArticle[] {
    return this.allArticles.filter((a) => a.isPickup);
  }

  setCategory(id: string) {
    this.activeCategory.set(id);
  }

  getCategoryLabel(id: string): string {
    return getCategoryLabel(id);
  }
}
