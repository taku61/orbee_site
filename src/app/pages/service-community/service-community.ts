import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animate.directive';
import { SERVICE_IMAGES } from '../../shared/image-assets';

@Component({
  selector: 'app-service-community-page',
  standalone: true,
  imports: [CommonModule, RouterLink, ScrollAnimateDirective],
  templateUrl: './service-community.html',
  styleUrl: './service-community.scss',
})
export class ServiceCommunityPage {
  services = [
    {
      title: 'Orbee College',
      description:
        '若者が互いに学び、成長できるコミュニティを運営しています。異業種交流やスキルアップイベント、メンタリングを通じて、次世代のリーダーを育成します。',
      items: [
        {
          name: 'コミュニティ運営',
          detail: '定期的な交流会・勉強会を開催し、メンバー同士のつながりを深める場を提供。オンライン・オフラインのハイブリッドで全国から参加可能です。',
        },
        {
          name: 'イベント企画',
          detail: '業界のトップランナーを招いたセミナーやワークショップ、ハッカソンなど、成長機会を豊富に提供します。',
        },
        {
          name: 'メンタリング',
          detail: '経験豊富なメンターによる1on1メンタリングを通じて、キャリアや事業の相談に乗ります。',
        },
      ],
      image: SERVICE_IMAGES.communityPeople,
    },
    {
      title: 'コミュニティ運営支援・コンサルティング',
      description:
        'コミュニティ運営で培ったノウハウを活かして、企業・団体のコミュニティ立ち上げから運営改善まで伴走型でご支援いたします。',
      items: [
        {
          name: 'コミュニティ設計',
          detail: 'ターゲット分析からコンセプト設計、プラットフォーム選定まで、成功するコミュニティの基盤を構築します。',
        },
        {
          name: 'エンゲージメント設計',
          detail: 'メンバーのアクティブ率を高めるための施策設計。コンテンツ計画・イベント設計・コミュニケーション設計を行います。',
        },
        {
          name: 'KPI策定・改善支援',
          detail: 'コミュニティの成功指標を定義し、定量・定性の両面からPDCAを回すためのフレームワークを提供します。',
        },
      ],
      image: SERVICE_IMAGES.communitySupport,
    },
  ];
}
