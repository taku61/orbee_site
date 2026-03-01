import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animate.directive';
import { SERVICE_IMAGES } from '../../shared/image-assets';

@Component({
  selector: 'app-service-region-page',
  standalone: true,
  imports: [CommonModule, RouterLink, ScrollAnimateDirective],
  templateUrl: './service-region.html',
  styleUrl: './service-region.scss',
})
export class ServiceRegionPage {
  services = [
    {
      title: '地方企業向け集客支援サービス',
      description:
        '地方企業の集客課題を包括的に解決します。SNS運用からWEB制作、ロゴデザイン、名刺作成、イベント運営まで、ブランディングに必要なすべてをワンストップでご支援いたします。',
      items: [
        {
          name: 'SNS運用',
          detail: 'Instagram・X・TikTok等の企画・運用・分析を一括代行。地域の魅力を発信し、認知拡大とファン獲得を実現します。',
        },
        {
          name: 'WEB制作',
          detail: '事業の魅力を最大限に伝えるコーポレートサイト・LP・ECサイトを制作。レスポンシブ対応・SEOを考慮した設計を行います。',
        },
        {
          name: 'ロゴデザイン・名刺作成',
          detail: '企業のブランドアイデンティティを形にするロゴデザインと、ビジネスシーンで印象に残る名刺デザインを提供します。',
        },
        {
          name: 'イベント運営',
          detail: '地域の特色を活かしたイベントの企画から運営まで。集客施策としてのイベントマーケティングを総合的にサポートします。',
        },
      ],
      image: SERVICE_IMAGES.workspace,
    },
    {
      title: '事業運営支援サービス',
      description:
        'AIを活用した最新のテクノロジーで、地方企業の事業運営をサポートします。業務効率化から意思決定支援まで、データドリブンなアプローチで持続可能な成長を実現します。',
      items: [
        {
          name: 'AI活用による業務効率化',
          detail: 'ChatGPTや生成AIを業務に組み込み、日常業務の自動化・効率化を支援。社内のDXを加速させます。',
        },
        {
          name: 'データ分析・意思決定支援',
          detail: '売上データ・顧客データの分析基盤を構築し、データに基づいた経営判断をサポートします。',
        },
        {
          name: '事業計画策定サポート',
          detail: '市場分析から収支シミュレーションまで、新規事業や既存事業の成長戦略策定を伴走型で支援します。',
        },
      ],
      image: SERVICE_IMAGES.dataTechnology,
    },
  ];
}
