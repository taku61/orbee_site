import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animate.directive';
import { SERVICE_IMAGES } from '../../shared/image-assets';

@Component({
  selector: 'app-service-hr-page',
  standalone: true,
  imports: [CommonModule, RouterLink, ScrollAnimateDirective],
  templateUrl: './service-hr.html',
  styleUrl: './service-hr.scss',
})
export class ServiceHrPage {
  services = [
    {
      title: '採用コンサルティングサービス',
      description:
        '企業の採用課題を根本から解決するため、採用戦略の策定から採用チャネルの開拓、エージェントディレクションまで一貫してご支援いたします。',
      items: [
        {
          name: '採用戦略策定',
          detail: '企業の事業計画やカルチャーを深く理解し、最適な採用戦略を設計します。ターゲットペルソナの設計から採用KPIの策定まで、戦略の土台を築きます。',
        },
        {
          name: '採用チャネル開拓',
          detail: '求人媒体、ダイレクトリクルーティング、リファラル、SNSなど最適なチャネルミックスを提案・構築します。',
        },
        {
          name: 'エージェントディレクション',
          detail: '人材紹介会社との関係構築・交渉・進捗管理を代行。エージェント経由の採用効率を最大化します。',
        },
      ],
      image: SERVICE_IMAGES.interview,
    },
    {
      title: '採用業務代行',
      description:
        '採用活動にかかる実務負担を軽減し、コア業務に集中できる環境を提供します。日程調整からスカウト、面接まで幅広く代行いたします。',
      items: [
        {
          name: '日程調整業務',
          detail: '候補者・面接官双方のスケジュール調整をスピーディーに実施。選考のリードタイム短縮に貢献します。',
        },
        {
          name: 'スカウト代行',
          detail: 'ターゲットに合わせたスカウト文面の作成・送信・返信対応を代行し、優秀な人材の母集団を形成します。',
        },
        {
          name: '面接代行',
          detail: '一次面接やカジュアル面談の代行を通じて、採用担当者の工数を削減しながらスクリーニング精度を維持します。',
        },
      ],
      image: SERVICE_IMAGES.collaboration,
    },
  ];
}
