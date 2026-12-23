# unchunks portfolio

ゲーム開発者 unchunks のポートフォリオサイト。  
React + Vite + Tailwind CSS で構築されています。
https://unchunks.github.io

---

## セットアップ

```bash
npm install
npm run dev      # 開発サーバー起動 → http://localhost:5173
npm run build    # 本番ビルド
npm run preview  # ビルド結果をローカルで確認
```

---

## ディレクトリ構造

```
src/
├── App.jsx                          ★ページの登録（ページ追加の起点）
├── data.jsx                         ★プロフィールと外部リンク
├── index.css                         デザインのルールと全スタイル
├── main.jsx                          エントリポイント
│
├── hooks/
│   └── usePageTitle.js               ブラウザのタブに出るページ名
│
├── components/
│   ├── common/                       全ページ共通（App.jsx から自動で適用）
│   │   ├── PageLayout.jsx            ヘッダー + 本文 + フッター
│   │   ├── Navigation.jsx
│   │   └── Footer.jsx
│   ├── logo/                         撃って崩せるロゴ
│   │   ├── LogoStage.jsx             トップページに置く React コンポーネント
│   │   ├── logoGame.js               ミニゲーム本体
│   │   ├── logoData.js               ロゴと自機のドットデータ
│   │   └── FallenLogo.jsx            フッターの崩れたロゴ
│   ├── scenes/                       作品ごとの絵
│   │   ├── ViaLacteaScene.jsx
│   │   ├── RogueScene.jsx
│   │   └── dungeon.js                Rogue の区域分割法を移植したダンジョン生成
│   └── ui/                           汎用 UI コンポーネント
│
├── pages/                            各ページ
│
└── content/                          ★編集頻度が高いコンテンツ
    ├── projects/
    │   ├── index.js                  作品一覧（ここに追加・この順に表示）
    │   ├── _template.jsx             作品テンプレート
    │   └── eneme.jsx                 （現在非公開）
    └── posts/
        ├── index.js                  記事一覧（ここに追加）
        └── _template.jsx             記事テンプレート
```

---

## ✅ 新しいページを追加する（2ステップ）

### Step 1 — ページファイルを作成

```jsx
// src/pages/About.jsx
import React from 'react';
import { usePageTitle } from '../hooks/usePageTitle';

export default function About() {
    usePageTitle('自己紹介');

    return (
        <main className="page">
            <h1 className="title-l page-title">自己紹介</h1>
            <p>ここにコンテンツを書く。</p>
        </main>
    );
}
```

### Step 2 — App.jsx に登録

```js
// src/App.jsx
import About from './pages/About';  // ← インポート追加

const NAV_PAGES = [
    { path: '/projects', label: '作品',     element: <Projects /> },
    { path: '/blog',     label: '開発記',   element: <Blog />     },
    { path: '/contact',  label: '連絡先',   element: <Contact />  },
    { path: '/about',    label: '自己紹介', element: <About />    }, // ← 追加
];
```

ナビゲーションバーに自動でリンクが追加されます。

---

## ✅ 新しいプロジェクトを追加する（2ステップ）

### Step 1 — プロジェクトファイルを作成

`_template.jsx` をコピーして編集します。

```jsx
// src/content/projects/mynewgame.jsx
import React from 'react';

export const mynewgame = {
    id: 'mynewgame',                   // URLに使われる (/projects/mynewgame)
    title: 'My New Game',
    description: '短い説明文（一覧に表示）',
    tags: ['Action', '2D'],
    visual: <img src="/images/projects/mynewgame/screenshot.png" alt="画面の説明" />,  // 省略可
    links: [
        { label: 'unityroom でプレイ', url: 'https://unityroom.com/games/mynewgame', type: 'play' },
        { label: 'ソースコードを見る', url: 'https://github.com/unchunks/mynewgame' },
    ],
    details: (                         // HTML タグをそのまま書けばデザインが当たる
        <>
            <p className="lead">ゲームの概要。</p>
            <section>
                <h2>特徴</h2>
                <ul><li>ここに特徴を書く</li></ul>
            </section>
        </>
    ),
};
```

### Step 2 — index.js に登録

```js
// src/content/projects/index.js
import { mynewgame } from './mynewgame';  // ← インポート追加

export const allProjects = [
    reversist,
    vialactea,
    rogue,
    mynewgame,  // ← 追加
];
```

---

## ✅ 新しい記事（DevLog）を追加する（2ステップ）

### Step 1 — `_template.jsx` をコピーして編集

```bash
cp src/content/posts/_template.jsx src/content/posts/2025_10_24_physics.jsx
```

### Step 2 — index.js に登録

```js
// src/content/posts/index.js
import { post_2025_10_24 } from './2025_10_24_physics';

export const allPosts = [
    post_2025_10_24,
];
```

---

## デザインのルール

`src/index.css` の先頭にまとまっています。

1. **単位はロゴの1ドット。** ページ幅の 1/55 を `--u` とし、列幅や余白をその倍数で決める
2. **色は横位置で決まる。** 使うのは白・黒と、ロゴの虹色（`--spectrum`）だけ
3. **見出しはドット文字。** にじまないよう、文字サイズは必ず 16px の倍数にする

| 変数           | 用途                               |
|----------------|------------------------------------|
| `--u`          | ロゴの1ドットの大きさ              |
| `--spectrum`   | ホバー時の下線などに使う虹色       |
| `--text-sub`   | タグなど補足の文字色               |
| `--font-dot`   | 見出しフォント（DotGothic16）      |
| `--font-body`  | 本文フォント（LINE Seed JP）       |
