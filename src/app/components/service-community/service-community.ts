import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SERVICE_IMAGES } from '../../shared/image-assets';

@Component({
  selector: 'app-service-community',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './service-community.html',
  styleUrl: './service-community.scss',
})
export class ServiceCommunity {
  services = [
    {
      title: 'Orbee College',
      subtitle: '若者向けコミュニティ運営',
      description:
        '若者が互いに学び、成長できるコミュニティを運営しています。異業種交流やスキルアップイベント、メンタリングを通じて、次世代のリーダーを育成します。',
      image: SERVICE_IMAGES.communityPeople,
      tags: ['コミュニティ運営', 'イベント企画', 'メンタリング', 'スキルアップ'],
    },
    {
      title: 'コミュニティ運営支援・コンサルティング',
      subtitle: 'ノウハウを活かした伴走支援',
      description:
        'コミュニティ運営で培ったノウハウを活かして、企業・団体のコミュニティ立ち上げから運営改善まで伴走型でご支援いたします。エンゲージメント向上や持続可能な運営モデルの構築をサポートします。',
      image: SERVICE_IMAGES.communitySupport,
      tags: ['コンサルティング', '運営支援', 'エンゲージメント設計', 'KPI策定'],
    },
  ];
}
