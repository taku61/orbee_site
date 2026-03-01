import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animate.directive';
import { NEWS_IMAGES } from '../../shared/image-assets';

interface NewsItem {
  date: string;
  title: string;
  category: string;
  isPickup: boolean;
  image: string;
}

@Component({
  selector: 'app-news-list',
  standalone: true,
  imports: [CommonModule, RouterLink, ScrollAnimateDirective],
  templateUrl: './news-list.html',
  styleUrl: './news-list.scss',
})
export class NewsList {
  pickupNews: NewsItem[] = [
    {
      date: '2026.2.12',
      title: 'コーポレートサイトをリニューアルしました。',
      category: 'お知らせ',
      isPickup: true,
      image: NEWS_IMAGES.office,
    },
  ];

  latestNews: NewsItem[] = [
    {
      date: '2026.2.12',
      title: 'コーポレートサイトをリニューアルしました。',
      category: 'お知らせ',
      isPickup: false,
      image: '',
    },
    {
      date: '',
      title: 'To be continued...',
      category: '',
      isPickup: false,
      image: '',
    },
  ];
}
