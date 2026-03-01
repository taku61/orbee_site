import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animate.directive';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [CommonModule, RouterLink, ScrollAnimateDirective],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutPage {
  companyInfo = [
    { label: '会社名', value: '株式会社Orbee' },
    { label: '設立', value: '2025年12月1日' },
    { label: '所在地', value: '〒150-0043 東京都渋谷区道玄坂1丁目10番8号 渋谷道玄坂東急ビル 2F-C' },
    { label: '事業内容', value: 'HR事業、PR事業、コミュニティ事業' },
  ];
}
