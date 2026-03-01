import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SERVICE_IMAGES } from '../../shared/image-assets';

@Component({
  selector: 'app-service-region',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './service-region.html',
  styleUrl: './service-region.scss',
})
export class ServiceRegion {
  services = [
    {
      title: '地方企業向け集客支援サービス',
      description:
        '地方企業の集客課題を包括的に解決します。SNS運用からWEB制作、ロゴデザイン、名刺作成、イベント運営まで、ブランディングに必要なすべてをワンストップでご支援いたします。',
      items: ['SNS運用', 'WEB制作', 'ロゴデザイン', '名刺作成', 'イベント運営'],
      image: SERVICE_IMAGES.workspace,
    },
    {
      title: '事業運営支援サービス',
      description:
        'AIを活用した最新のテクノロジーで、地方企業の事業運営をサポートします。業務効率化から意思決定支援まで、データドリブンなアプローチで持続可能な成長を実現します。',
      items: ['AI活用による業務効率化', 'データ分析・意思決定支援', '事業計画策定サポート'],
      image: SERVICE_IMAGES.dataTechnology,
    },
  ];
}
