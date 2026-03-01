import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animate.directive';
import {
  NewsArticle,
  ALL_NEWS,
  getCategoryLabel,
} from '../../shared/news-data';

@Component({
  selector: 'app-news-detail-page',
  standalone: true,
  imports: [CommonModule, RouterLink, ScrollAnimateDirective],
  templateUrl: './news-detail.html',
  styleUrl: './news-detail.scss',
})
export class NewsDetailPage implements OnInit {
  article = signal<NewsArticle | null>(null);
  relatedArticles = signal<NewsArticle[]>([]);

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      const id = params['id'];
      const found = ALL_NEWS.find((a) => a.id === id) ?? null;
      this.article.set(found);

      // 関連記事（同じカテゴリで自分以外、最大3件）
      if (found) {
        const related = ALL_NEWS.filter(
          (a) => a.id !== found.id && a.category === found.category
        ).slice(0, 3);
        this.relatedArticles.set(related);
      }
    });
  }

  getCategoryLabel(id: string): string {
    return getCategoryLabel(id);
  }
}
