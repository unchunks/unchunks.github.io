/**
 * src/content/projects/rogue.jsx
 */
import React from 'react';
import { RogueScene } from '../../components/scenes/RogueScene';

export const rogue = {
    id: 'rogue',
    title: 'Rogue',
    description: 'ランダム生成ダンジョンを探索するローグライクゲーム。死んだら最初からやり直し。',
    tags: ['Roguelike', 'Game Dev'],

    visual: <RogueScene />,

    links: [
        { label: 'ソースコードを見る', url: 'https://github.com/unchunks/Rogue' },
    ],

    details: (
        <>
            <p className="lead">
                ランダム生成されるダンジョンを探索する、王道ローグライクゲームです。毎回異なるマップ・敵配置で繰り返し遊べます。死んだらすべてを失い最初からやり直し——<strong>永続死（パーマデス）</strong>による緊張感が特徴です。
            </p>

            <section>
                <h2>特徴</h2>
                <ul>
                    <li>プロシージャル生成によるランダムマップ</li>
                    <li>パーマデス（死んだら最初から）による高い緊張感</li>
                    <li>ターン制の戦闘システム</li>
                    <li>探索・収集・強化のサイクル</li>
                </ul>
            </section>

            <section>
                <h2>基本操作</h2>
                <table>
                    <thead>
                        <tr><th>操作</th><th>キー</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>移動</td><td>WASD または 矢印キー</td></tr>
                        <tr><td>攻撃</td><td>移動キー（敵に隣接した状態で）</td></tr>
                        <tr><td>待機</td><td>スペースキー または Z</td></tr>
                    </tbody>
                </table>
            </section>

            <section>
                <h2>開発メモ</h2>
                <p>
                    ローグライクのコア部分——ダンジョン自動生成・ターン制管理・パーマデスの実装を学習目的で構築したプロジェクトです。ソースコードは GitHub で公開しています。
                </p>
            </section>
        </>
    ),
};
