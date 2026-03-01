/**
 * ============================================================
 *  画像アセット定数ファイル
 * ============================================================
 *  サイト内で使う画像パスを一元管理しています。
 *  画像を差し替えたいときは、
 *    1. public/assets/images/ 内のファイルを入れ替える
 *    2. ファイル名が変わった場合はこのファイルのパスを更新する
 *  の 2 ステップだけで完了します。
 *
 *  フォルダ構成:
 *    public/assets/images/
 *    ├── hero/          … トップページ ヒーロースライド
 *    ├── services/      … サービスページ用
 *    ├── about/         … 会社概要ページ用
 *    ├── news/          … ニュースページ用
 *    └── common/        … ロゴ・共通素材
 * ============================================================
 */

// ─── Hero スライド画像 ───────────────────────────
export const HERO_IMAGES = {
  beach:     'assets/images/hero/hero-beach.jpg',
  blueOcean: 'assets/images/hero/hero-blue-ocean.jpg',
  emerald:   'assets/images/hero/hero-emerald.jpg',
  sunset:    'assets/images/hero/hero-sunset.jpg',
  waves:     'assets/images/hero/hero-waves.jpg',
};

// ─── サービス系画像 ──────────────────────────────
export const SERVICE_IMAGES = {
  /** 人材（HR）サービス – ヒーロー & カード */
  hrProfessional:  'assets/images/services/hr-professional.jpg',
  /** 採用コンサルティング */
  interview:       'assets/images/services/interview.jpg',
  /** HR業務アウトソーシング */
  collaboration:   'assets/images/services/collaboration.jpg',

  /** 地域創生 – ヒーロー & カード */
  regionCity:      'assets/images/services/region-city.jpg',
  /** 地域コレクション / ワークスペース */
  workspace:       'assets/images/services/workspace.jpg',
  /** 経営支援 / データ分析 */
  dataTechnology:  'assets/images/services/data-technology.jpg',

  /** コミュニティ – ヒーロー & カード */
  communityPeople: 'assets/images/services/community-people.jpg',
  /** コミュニティイベント */
  communityEvents: 'assets/images/services/community-events.jpg',
  /** コミュニティサポート */
  communitySupport:'assets/images/services/community-support.jpg',
};

// ─── About ページ画像 ────────────────────────────
export const ABOUT_IMAGES = {
  mission: 'assets/images/about/mission.jpg',
  vision:  'assets/images/about/vision.jpg',
};

// ─── News ページ画像 ─────────────────────────────
export const NEWS_IMAGES = {
  office: 'assets/images/news/office.jpg',
};

// ─── ロゴ ────────────────────────────────────────
//  黒ロゴ (透過PNG) → 白背景・スクロール後のヘッダーに使用
//  白ロゴは CSS filter: invert(1) brightness(10) で反転生成
export const LOGO_IMAGES = {
  /** 横長ロゴ (アイコン + "Orbee Inc.") — 黒・透過PNG */
  fullDark:  'assets/images/common/logo-full-dark.png',
  /** アイコンのみ — 黒・透過PNG */
  iconDark:  'assets/images/common/logo-icon-dark.png',
};
