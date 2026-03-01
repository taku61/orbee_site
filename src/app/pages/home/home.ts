import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Hero } from '../../components/hero/hero';
import { NewsList } from '../../components/news-list/news-list';
import { ScrollAnimateDirective } from '../../shared/directives/scroll-animate.directive';
import { CountUpDirective } from '../../shared/directives/count-up.directive';
import { SERVICE_IMAGES } from '../../shared/image-assets';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    Hero,
    NewsList,
    ScrollAnimateDirective,
    CountUpDirective,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  services = [
    {
      num: '01',
      enLabel: 'HR',
      title: 'HR事業',
      description: '採用戦略策定から業務代行まで、企業の人材課題をワンストップで解決します。',
      image: SERVICE_IMAGES.hrProfessional,
      link: '/service/hr',
    },
    {
      num: '02',
      enLabel: 'PR',
      title: 'PR事業',
      description: 'SNS運用・WEB制作からAI活用まで、企業のブランディングと集客を包括的に支援します。',
      image: SERVICE_IMAGES.regionCity,
      link: '/service/region',
    },
    {
      num: '03',
      enLabel: 'Community',
      title: 'コミュニティ事業',
      description: 'Orbee Collegeの運営と、コミュニティ運営支援・コンサルティングを提供します。',
      image: SERVICE_IMAGES.communityPeople,
      link: '/service/community',
    },
  ];
}
