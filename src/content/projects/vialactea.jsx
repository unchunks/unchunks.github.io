/**
 * src/content/projects/vialactea.jsx
 */
import React from 'react';
import { ViaLacteaScene } from '../../components/scenes/ViaLacteaScene';

const IMAGE_DIR = '/projects/ViaLactea/image';

const CHARACTERS = [
    { name: 'PLAYER',   score: '—',  hp: 3,  size: 30, speed: 10, bulletSpeed: 15, rate: '—' },
    { name: 'STOP',     score: 40,   hp: 5,  size: 40, speed: 0,  bulletSpeed: 8,  rate: 34.25 },
    { name: 'STRAIGHT', score: 50,   hp: 5,  size: 40, speed: 5,  bulletSpeed: 15, rate: 27.4 },
    { name: 'ZIGZAG',   score: 80,   hp: 8,  size: 40, speed: 5,  bulletSpeed: 15, rate: 17.125 },
    { name: 'FAST',     score: 200,  hp: 3,  size: 30, speed: 10, bulletSpeed: 30, rate: 6.85 },
    { name: 'BOSS',     score: 1000, hp: 30, size: 80, speed: 3,  bulletSpeed: 15, rate: 0.274 },
];

const ITEMS = [
    { name: 'BULLET', effect: '弾が 3 方向に増える',            duration: '5 秒間' },
    { name: 'HEAL',   effect: '体力を 1 回復する',              duration: '即時' },
    { name: 'SPEED',  effect: 'スピードが永続的に +5 上昇する', duration: '永続' },
];

/** 名前と同じファイル名のドット絵を添えて表示する */
const spriteName = (name) => (
    <span className="sprite-name">
        <img src={`${IMAGE_DIR}/${name.toLowerCase()}.png`} alt="" width="40" height="40" />
        {name}
    </span>
);

export const vialactea = {
    id: 'vialactea',
    title: 'Via Lactea',
    description: 'ドット絵調のイラストを用いたレトロな 2D シューティングゲーム。ハイスコアを目指せ！',
    tags: ['Shooting', 'Pixel Art', '2D'],

    visual: <ViaLacteaScene />,

    links: [
        { label: 'ソースコードを見る', url: 'https://github.com/unchunks/VIA-LACTEA' },
    ],

    details: (
        <>
            <p className="lead">
                ドット絵調のイラストを用いたレトロな 2D シューティングゲーム。敵を倒してスコアを稼ぎ、ハイスコアを目指せ。ただし、ボスを倒すとゲームクリアになりスコアが伸ばせなくなる——<strong>クリアを急ぐか、稼ぎを優先するか</strong>の駆け引きがこのゲームの核心です。
            </p>

            <section>
                <h2>基本操作</h2>
                <table>
                    <thead>
                        <tr><th>操作</th><th>キー</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>左移動</td><td>A または ←</td></tr>
                        <tr><td>右移動</td><td>D または →</td></tr>
                        <tr><td>上移動</td><td>W または ↑</td></tr>
                        <tr><td>下移動</td><td>S または ↓</td></tr>
                        <tr><td>弾を発射</td><td>スペースキー</td></tr>
                    </tbody>
                </table>
            </section>

            <section>
                <h2>目的</h2>
                <ul>
                    <li>敵を倒してスコアを積み重ね、ハイスコアを更新する</li>
                    <li>最終的にボスを撃破してゲームクリアを目指す</li>
                </ul>
            </section>

            <section>
                <h2>駆け引きの要素</h2>
                <ul>
                    <li>敵の種類ごとに撃破スコアが異なる（強い敵ほど高得点）</li>
                    <li>スコアが低い敵ほど出現頻度が高く、稼ぎやすい</li>
                    <li>ボスを倒すとゲームクリアだが、その後スコアを伸ばせない</li>
                </ul>
            </section>

            <section>
                <h2>キャラクター仕様</h2>
                <div className="table-scroll">
                    <table className="table-numbers">
                        <thead>
                            <tr>
                                <th>名称</th><th>スコア</th><th>体力</th><th>サイズ</th>
                                <th>スピード</th><th>弾速</th><th>出現頻度</th>
                            </tr>
                        </thead>
                        <tbody>
                            {CHARACTERS.map((c) => (
                                <tr key={c.name}>
                                    <td>{spriteName(c.name)}</td>
                                    <td>{c.score}</td><td>{c.hp}</td><td>{c.size}</td>
                                    <td>{c.speed}</td><td>{c.bulletSpeed}</td><td>{c.rate}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section>
                <h2>アイテム</h2>
                <div className="table-scroll">
                    <table>
                        <thead>
                            <tr><th>名称</th><th>効果</th><th>持続</th></tr>
                        </thead>
                        <tbody>
                            {ITEMS.map((item) => (
                                <tr key={item.name}>
                                    <td>{spriteName(item.name)}</td>
                                    <td>{item.effect}</td><td>{item.duration}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </>
    ),
};
