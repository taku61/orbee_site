import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about').then((m) => m.AboutPage),
  },
  {
    path: 'service/hr',
    loadComponent: () =>
      import('./pages/service-hr/service-hr').then((m) => m.ServiceHrPage),
  },
  {
    path: 'service/region',
    loadComponent: () =>
      import('./pages/service-region/service-region').then((m) => m.ServiceRegionPage),
  },
  {
    path: 'service/community',
    loadComponent: () =>
      import('./pages/service-community/service-community').then((m) => m.ServiceCommunityPage),
  },
  {
    path: 'news',
    loadComponent: () =>
      import('./pages/news/news').then((m) => m.NewsPage),
  },
  {
    path: 'news/:id',
    loadComponent: () =>
      import('./pages/news-detail/news-detail').then((m) => m.NewsDetailPage),
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact/contact').then((m) => m.ContactPage),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
