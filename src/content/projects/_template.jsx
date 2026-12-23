/**
 * src/content/projects/_template.jsx — 作品ファイルのテンプレート
 *
 * 【使い方】
 *   1. このファイルをコピー
 *        cp _template.jsx mygame.jsx
 *   2. エクスポート名・各フィールドを編集
 *   3. index.js に登録
 *        import { mygame } from './mygame';
 *        export const allProjects = [ ..., mygame ];
 */
import React from 'react';

export const project_TEMPLATE = {

    /* ── 基本情報（必須） ──────────────────────────────── */

    /** URL に使われる識別子。英数字とハイフンのみ。重複不可。
     *  例: 'my-game' → /projects/my-game */
    id: 'my-game',

    /** 一覧・詳細ページに表示されるタイトル */
    title: 'ゲームタイトル',

    /** 一覧に表示される短い説明（〜60字推奨） */
    description: 'ゲームの概要を一文で説明します。',

    /** タグ。作品ページのしぼり込みにも使われます。
     *  既存タグ例: 'Shooting' | 'Roguelike' | 'Pixel Art' | '2D' | 'Unity' | 'AI' */
    tags: ['Action', '2D'],


    /* ── 作品の絵（任意） ──────────────────────────────── */

    /** 横長（55:24、スマホでは 4:3）の枠いっぱいに表示されます。横幅 1400px 以上の画面写真がおすすめ。
     *  省略すると、黒地にタイトルだけが表示されます。
     *  見せたい部分が切れるときは style={{ objectPosition: '50% 30%' }} で調整できます。 */
    // visual: <img src="/images/projects/my-game/screenshot.png" alt="画面の内容の説明" />,


    /* ── 外部リンク（任意・不要な行は削除してください） ── */

    /** type: 'play' を付けたリンクは黒いボタンになり、一覧にも表示されます */
    links: [
        // { label: 'unityroom でプレイ', url: 'https://unityroom.com/games/my-game', type: 'play' },
        // { label: 'ソースコードを見る', url: 'https://github.com/unchunks/my-game' },
    ],


    /* ── 詳細ページの本文（任意） ──────────────────────── */
    /**
     * HTML タグをそのまま書けば、サイトのデザインになります。
     *   <p className="lead">  … 冒頭の概要（少し大きい文字）
     *   <section> + <h2>      … ひとつの話題。見出しが左、内容が右に並ぶ
     *   <h3> <p> <ul> <table> <pre> <strong> <code>
     *   <div className="table-scroll"> … 列の多い表を囲むと、スマホで横スクロールになる
     *
     * 日本語の段落は途中で改行すると空白が入るので、1文は1行で書いてください。
     */
    details: (
        <>
            <p className="lead">ゲームの概要をここに書きます。</p>

            <section>
                <h2>特徴</h2>
                <ul>
                    <li>特徴や仕様を箇条書きで並べます</li>
                    <li>3〜5項目程度が読みやすいです</li>
                </ul>
            </section>

            <section>
                <h2>操作方法</h2>
                <table>
                    <thead>
                        <tr><th>操作</th><th>キー</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>移動</td><td>WASD または 矢印キー</td></tr>
                        <tr><td>ジャンプ</td><td>スペースキー</td></tr>
                    </tbody>
                </table>
            </section>

            <section>
                <h2>開発メモ</h2>
                <h3>工夫した点</h3>
                <p>実装で工夫した点や苦労した点などを書きます。</p>
            </section>
        </>
    ),
};
