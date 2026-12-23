/**
 * src/content/projects/eneme.jsx
 *
 * 現在 index.js でコメントアウト中。
 * 公開するときは index.js の該当行のコメントを外してください。
 */
import React from 'react';

export const eneme = {
    id: 'eneme',
    title: 'えねMe',
    description: 'プレイヤーがモンスターとしてダンジョンを守る、敵視点のローグライク。',
    tags: ['New Project', 'Strategy', 'Roguelike'],

    // visual: 画面写真ができたら追記（ない間はタイトルだけの面になる）
    // links:  公開後に追記

    details: (
        <>
            <p className="lead">
                通常のローグライクとは<strong>視点を逆転</strong>させた新感覚ゲーム。プレイヤーはモンスターとなり、ダンジョンに侵入してくる冒険者からフロアを守ります。冒険者の行動を読みながら、仲間のモンスターを配置・指揮して撃退しましょう。
            </p>

            <section>
                <h2>コンセプト</h2>
                <ul>
                    <li>「倒される側」を操作するという逆転の発想</li>
                    <li>冒険者の攻略パターンを読む戦略的なゲームプレイ</li>
                    <li>モンスターと冒険者がともに成長していく動的なバランス</li>
                    <li>プレイヤーの戦術によってダンジョンの構造が変化する</li>
                </ul>
            </section>

            <section>
                <h2>開発スケジュール（暫定）</h2>
                <div className="table-scroll">
                    <table>
                        <thead>
                            <tr><th>フェーズ</th><th>内容</th><th>時期</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>企画</td><td>ゲームデザイン・仕様策定</td><td>〜 2025 年初</td></tr>
                            <tr><td>プロトタイプ</td><td>基本システムの実装・検証</td><td>2025 年上半期</td></tr>
                            <tr><td>アルファ版</td><td>コアループ完成</td><td>2025 年夏頃</td></tr>
                            <tr><td>ベータテスト</td><td>外部テスタによる検証・調整</td><td>2025 年秋〜冬頃</td></tr>
                            <tr><td>正式リリース</td><td>ストア公開</td><td>2026 年予定</td></tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section>
                <h2>開発メモ</h2>
                <p>
                    このプロジェクトは現在企画・初期開発フェーズです。詳細な仕様・ゲームプレイ動画などは決まり次第このページを更新します。
                </p>
            </section>
        </>
    ),
};
