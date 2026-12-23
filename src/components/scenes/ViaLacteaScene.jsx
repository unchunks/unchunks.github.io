/**
 * ViaLacteaScene.jsx — ゲームのドット絵をポスターの構図で並べた場面
 */
import React from 'react';

const IMAGE_DIR = '/projects/ViaLactea/image';

/* x, y は中心の位置、w は幅（すべて画面に対する %）。敵は下向きにする */
const SPRITES = [
    { name: 'boss',     x: 50, y: 25, w: 16,  enemy: true },
    { name: 'straight', x: 13, y: 22, w: 7,   enemy: true },
    { name: 'straight', x: 23, y: 42, w: 7,   enemy: true },
    { name: 'stop',     x: 76, y: 48, w: 7,   enemy: true },
    { name: 'zigzag',   x: 87, y: 20, w: 7,   enemy: true },
    { name: 'fast',     x: 90, y: 74, w: 7,   enemy: true },
    { name: 'player',   x: 50, y: 86, w: 7 },
];
const BULLETS = [
    ...[50, 57, 64, 71].map((y) => ({ x: 50, y, color: '#00ff1a' })),
    { x: 13, y: 48, color: '#ff00fb' },
    { x: 13, y: 74, color: '#ff00fb' },
    { x: 23, y: 72, color: '#ff00fb' },
    { x: 76, y: 78, color: '#ffb300' },
    { x: 87, y: 45, color: '#00f7ff' },
    { x: 34, y: 20, color: '#ff00a2' },
    { x: 65, y: 62, color: '#ff00a2' },
];
const STARS = [
    [4, 12], [9, 63], [18, 8], [19, 88], [28, 30], [30, 80], [39, 45], [42, 9], [44, 70],
    [59, 58], [61, 12], [66, 82], [68, 30], [72, 14], [81, 70], [84, 38], [93, 86], [96, 47],
];

const at = (x, y) => ({ left: `${x}%`, top: `${y}%` });

export function ViaLacteaScene() {
    return (
        <div className="scene-vialactea" role="img" aria-label="Via Lactea の場面。自機が弾を撃ちながら、ボスと敵機の編隊に向かっています。">
            {STARS.map(([x, y]) => <i key={`${x}-${y}`} className="star" style={at(x, y)} />)}
            {BULLETS.map(({ x, y, color }) => (
                <i key={`${x}-${y}`} className="shot" style={{ ...at(x, y), background: color }} />
            ))}
            {SPRITES.map(({ name, x, y, w, enemy }) => (
                <img
                    key={`${name}-${x}`}
                    src={`${IMAGE_DIR}/${name}.png`}
                    alt=""
                    className={enemy ? 'enemy' : undefined}
                    style={{ ...at(x, y), width: `${w}%` }}
                />
            ))}
        </div>
    );
}
