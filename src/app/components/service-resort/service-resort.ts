import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SERVICE_IMAGES } from '../../shared/image-assets';

@Component({
  selector: 'app-service-hr',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './service-resort.html',
  styleUrl: './service-resort.scss',
})
export class ServiceHr {
  services = [
    {
      title: '採用コンサルティングサービス',
      description:
        '企業の採用課題を根本から解決するため、採用戦略の策定から採用チャネルの開拓、エージェントディレクションまで一貫してご支援いたします。',
      items: ['採用戦略策定', '採用チャネル開拓', 'エージェントディレクション'],
      image: SERVICE_IMAGES.interview,
    },
    {
      title: '採用業務代行',
      description:
        '採用活動にかかる実務負担を軽減し、コア業務に集中できる環境を提供します。日程調整からスカウト、面接まで幅広く代行いたします。',
      items: ['日程調整業務', 'スカウト代行', '面接代行'],
      image: SERVICE_IMAGES.collaboration,
    },
  ];
}
