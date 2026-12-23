/**
 * src/content/posts/_template.jsx — 記事（開発記）のテンプレート
 *
 * 【使い方】
 *   1. このファイルをコピー
 *        cp _template.jsx 2025_10_24_physics_engine.jsx
 *   2. エクスポート名・各フィールドを編集
 *   3. index.js に登録
 *        import { post_2025_10_24 } from './2025_10_24_physics_engine';
 *        export const allPosts = [ ..., post_2025_10_24 ];
 */
import React from 'react';
import { Callout } from '../../components/ui/Callout';

export const post_YYYYMMDD_SLUG = {

    /* ── 記事の情報（必須） ────────────────────────────── */

    /** ユニークな数値 ID。日付ベース（例: 20251024）がおすすめです */
    id: 20251024,

    /** 記事タイトル */
    title: '記事タイトルをここに書く',

    /** 公開日。"YYYY-MM-DD" 形式で記入してください */
    date: '2025-10-24',

    /** カテゴリ。一覧ページのしぼり込みに使われます。
     *  推奨カテゴリ: 'Engineering' | 'Design' | 'GameDev' | 'Diary' | 'Release' */
    category: 'Engineering',

    /** 一覧とトップページに表示される概要（〜100字推奨） */
    excerpt: 'ここに記事の概要を書きます。100字程度が目安です。',


    /* ── 本文（任意） ──────────────────────────────────── */
    /**
     * 使えるタグは作品の details と同じです（src/content/projects/_template.jsx を参照）。
     * 加えて <Callout> で補足や注意を目立たせられます。
     */
    content: (
        <>
            <p className="lead">記事の導入文をここに書きます。</p>

            <section>
                <h2>学んだこと</h2>
                <ul>
                    <li>箇条書きの項目をここに書きます</li>
                    <li>3〜7項目程度が読みやすいです</li>
                </ul>
            </section>

            <section>
                <h2>コードサンプル</h2>
                <p>コードの説明文をここに書きます。</p>
                <pre>{`// C# サンプル（インデントはそのまま保持されます）
void Update()
{
    if (Input.GetKeyDown(KeyCode.Space))
    {
        Jump();
    }
}`}</pre>
            </section>

            <section>
                <h2>気づき</h2>
                <Callout color="green" label="コツ">うまくいった方法を書きます。</Callout>
                <Callout color="blue" label="補足">参考情報を書きます。</Callout>
                <Callout color="red" label="注意">ハマったことを書きます。</Callout>
            </section>

            <section>
                <h2>結果</h2>
                <table>
                    <thead>
                        <tr><th>項目</th><th>変更前</th><th>変更後</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>フレームレート</td><td>30 FPS</td><td>60 FPS</td></tr>
                        <tr><td>ロード時間</td><td>4.2 秒</td><td>1.1 秒</td></tr>
                    </tbody>
                </table>
            </section>
        </>
    ),
};
