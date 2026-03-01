import { NEWS_IMAGES } from './image-assets';

export interface NewsArticle {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  /** 記事本文 — HTML を含めて OK */
  body: string;
  category: string;
  image: string;
  isPickup: boolean;
}

export const NEWS_CATEGORIES = [
  { id: 'all', label: 'すべて' },
  { id: 'press', label: 'プレスリリース' },
  { id: 'notice', label: 'お知らせ' },
  { id: 'media', label: 'メディア掲載' },
  { id: 'achievement', label: '実績' },
];

export function getCategoryLabel(id: string): string {
  return NEWS_CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

export const ALL_NEWS: NewsArticle[] = [
  {
    id: '1',
    date: '2026.2.12',
    title: 'コーポレートサイトをリニューアルしました。',
    excerpt:
      '株式会社Orbeeのコーポレートサイトをリニューアルいたしました。事業内容やミッション・ビジョンをより分かりやすくお伝えできるよう、デザインを一新しました。',
    body: `<p>株式会社Orbeeのコーポレートサイトをリニューアルいたしました。</p>
<p>事業内容やミッション・ビジョンをより分かりやすくお伝えできるよう、デザインを一新しました。今回のリニューアルでは、以下のポイントを重視しています。</p>
<h3>リニューアルのポイント</h3>
<ul>
  <li>HR事業・PR事業・コミュニティ事業の3つの柱を明確に打ち出したデザイン</li>
  <li>動画を活用したダイナミックなビジュアル表現</li>
  <li>スマートフォンでも快適に閲覧いただけるレスポンシブ対応</li>
  <li>お問い合わせまでの導線を改善し、より気軽にご相談いただける設計</li>
</ul>
<p>今後もOrbeeの最新情報を発信してまいります。引き続きよろしくお願いいたします。</p>`,
    category: 'notice',
    image: NEWS_IMAGES.office,
    isPickup: true,
  },
  {
    id: '2',
    date: '',
    title: 'To be continued...',
    excerpt: '新しいニュースは随時更新してまいります。今後の活動にご期待ください。',
    body: '<p>新しいニュースは随時更新してまいります。今後の活動にご期待ください。</p>',
    category: 'notice',
    image: '',
    isPickup: false,
  },
];
