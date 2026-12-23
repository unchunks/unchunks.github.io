/**
 * src/content/projects/reversist.jsx
 * Reversist — 新感覚リバーシ
 */
import React from 'react';

const IMAGE_DIR = '/images/projects/reversist';

const SPECIAL_STONES = [
    {
        name: '拡張石',
        image: 'Expander.png',
        effect: '置くと同時に、盤をひとまわり大きくできます。角の場所を変えて逆転の一手にしましょう。',
    },
    {
        name: '固定石',
        image: 'Fixed.png',
        effect: '一度置くと二度とひっくり返りません。爆弾石では壊されてしまうので使いどころを見極めましょう。',
    },
    {
        name: '爆弾石',
        image: 'Bomb.png',
        effect: '置いて周囲のマスをひっくり返した後、自身と周囲1マスの石を壊します。自分の石も壊してしまうので、置く場所には注意しましょう。',
    },
    {
        name: '幻影石',
        image: 'Phantom.png',
        effect: '置いて周囲の石をひっくり返した後、消えてしまいます。使いこなすのは難しいですが、うまく使うと強力な石です。',
    },
    {
        name: '諜報石',
        image: 'Spy.png',
        effect: '相手の色として置いた後、この石のみ自分の色に戻ります。相手の石を増やしてしまいますが、うまく使って自分の置ける場所を増やしましょう。',
    },
];

const TIMELINE = [
    { phase: '企画・設計',         date: '2025年2月', note: 'ゲームコンセプト・特殊石の仕様策定' },
    { phase: '基本実装',           date: '2025年3月', note: 'ボード・ルール・基本 UI の実装' },
    { phase: 'AI 実装',            date: '2025年4月', note: 'MCTS による思考ルーチン構築' },
    { phase: 'リファクタリング',   date: '2025年5月', note: 'Strategy パターン導入・MVC 整備' },
    { phase: 'チュートリアル追加', date: null,        note: '特殊石の効果を体験できるモード' },
    { phase: 'AI 強化・最適化',    date: null,        note: 'より深く読む AI の開発と全体最適化' },
];

const CODE_STRATEGY = `using System.Collections.Generic;

/// <summary>全ての石の基底クラス</summary>
public abstract class StoneStrategy
{
    /// <summary>反転判定時に使用する色を取得する</summary>
    public virtual StoneColor GetAttackColor(StoneColor myColor)
        => myColor;

    /// <summary>
    /// 石が置かれ、反転処理が終わった後に発動する効果
    /// </summary>
    public virtual void OnAfterPlacement(
        BoardState board,
        PlayerMove move,
        List<Position> flippedStones,
        MoveResult outResult) { }
}`;

export const reversist = {
    id: 'reversist',
    title: 'Reversist',
    description: '特殊効果を持つ石で盤面が一変する、クラシック + α の新感覚リバーシ。',
    tags: ['Board Game', 'Unity', 'AI', 'MVC'],

    visual: (
        <img
            src={`${IMAGE_DIR}/Thumbnail.png`}
            alt="Reversist の対局画面。青緑に光る盤の中央に、白と黒の石が2つずつ置かれています。"
            className="board"
        />
    ),

    links: [
        { label: 'unityroom でプレイ', url: 'https://unityroom.com/games/unchunks-reversist', type: 'play' },
        { label: 'ソースコードを見る', url: 'https://github.com/unchunks/Reversist' },
    ],

    details: (
        <>
            <p className="lead">
                戦略がより複雑に！？新感覚リバーシ。クラシック + α で生まれる、新しい逆転体験。
            </p>

            <section>
                <h2>作品概要</h2>
                <table>
                    <tbody>
                        {[
                            ['タイトル', 'Reversist（リバーシスト）'],
                            ['ジャンル', '対戦型ボードゲーム'],
                            ['開発環境', 'Unity 6000.2 + Visual Studio'],
                            ['開発期間', '2025年2月〜'],
                            ['開発形態', '個人開発'],
                            ['担当範囲', '企画 / 実装 / UI / AI'],
                            ['制作目的', '脱・定石 — 従来のリバーシを超える戦略体験の提供'],
                        ].map(([key, value]) => (
                            <tr key={key}><th scope="row">{key}</th><td>{value}</td></tr>
                        ))}
                    </tbody>
                </table>
            </section>

            <section>
                <h2>ゲーム概要</h2>
                <p>
                    誰もが知っているリバーシのルールをベースに、<strong>「特殊効果を持つ石」</strong>という要素を追加したボードゲームです。盤面の拡張やルールを破壊するような効果により、盤面の状況が一変する展開を楽しめます。クラシックなリバーシとは違い、ただ石を置くだけではなく、<strong>定石を崩すような奇手</strong>が有効になるのが最大の特徴です。
                </p>
            </section>

            <section>
                <h2>特殊石の効果</h2>
                <ul className="stones">
                    {SPECIAL_STONES.map((stone) => (
                        <li key={stone.name}>
                            <img src={`${IMAGE_DIR}/${stone.image}`} alt="" width="200" height="200" />
                            <div>
                                <h3>{stone.name}</h3>
                                <p>{stone.effect}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            <section>
                <h2>技術スタック</h2>
                <table>
                    <tbody>
                        <tr><th scope="row">エンジン</th><td>Unity 6000.2</td></tr>
                        <tr><th scope="row">IDE</th><td>Visual Studio</td></tr>
                        <tr><th scope="row">非同期</th><td>UniTask</td></tr>
                        <tr><th scope="row">AI 探索</th><td>MCTS（自前実装）</td></tr>
                    </tbody>
                </table>
            </section>

            <section>
                <h2>技術的なこだわり</h2>

                <h3>疎結合な設計</h3>
                <p>
                    Unity 開発で複雑になりがちな依存関係を整理するために <strong>VContainer</strong> を使用した
                    DI（依存性注入）を採用。イベント処理には <strong>MessagePipe</strong> による
                    Pub/Sub パターンを導入しました。UI・ゲームロジック・オブジェクト同士を疎結合に保つ MVC 設計により、初期化順序によるエラーを排除し、メンテナンス性の高いコードベースを実現しています。
                </p>

                <h3>Strategy パターンによる特殊効果の共通化</h3>
                <p>
                    以前は各石の特殊効果を条件分岐（if/switch）で実装していましたが、<strong>抽象基底クラス StoneStrategy</strong> を作成し、各石がそれを継承して <code>OnAfterPlacement</code> をオーバーライドする設計に変更。石の追加・変更が既存コードに影響を与えない、開放閉鎖原則に沿った構造になりました。
                </p>
                <pre>{CODE_STRATEGY}</pre>

                <h3>MCTS（モンテカルロ木探索）の自前実装</h3>
                <p>
                    思考ルーチンに <strong>MCTS（Monte Carlo Tree Search）</strong> を自前で実装。<strong>UniTask</strong> を使った非同期処理により、AI 思考中もメインスレッドをブロックせず、スムーズなゲーム体験を維持しています。スレッド制約が厳しい <strong>WebGL 環境</strong>でも動作するよう設計されています。
                </p>
            </section>

            <section>
                <h2>開発タイムライン</h2>
                <ol className="timeline">
                    {TIMELINE.map(({ phase, date, note }) => (
                        <li key={phase} className={date ? 'done' : 'planned'}>
                            <h3>{phase}</h3>
                            <p>{date ?? '予定'}</p>
                            <p>{note}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section>
                <h2>今後の展望</h2>
                <h3>チュートリアルの追加</h3>
                <p>
                    特殊石の効果を体感できる盤面を用意し、テキストガイド付きで初心者でもスムーズに入れる導線を整備する。
                </p>
                <h3>AI の強化</h3>
                <p>
                    まだ簡単に勝てるレベルのため、より深く探索できる AI を開発。全体的な最適化も並行して進める。
                </p>
            </section>
        </>
    ),
};
