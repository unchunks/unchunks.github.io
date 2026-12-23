/**
 * RogueScene.jsx
 * Rogue と同じ手順でダンジョンを生成して描く。開くたびに違う地形になる。
 */
import React, { useEffect, useRef, useState } from 'react';
import { generateDungeon, WALL } from './dungeon';

const COLS = 53; // 外周に1マスずつ壁を足して 55 × 24
const ROWS = 22;
const TILE = 32;

/* enemies.png は 64px 四方の敵が横に7体並んだ画像 */
const SPRITE = 64;
const DRAW_SIZE = 96;
const ENEMY_KINDS = 7;
const ENEMY_COUNT = 10; // ゲーム本体の同時出現数と同じ

const random = (n) => Math.floor(Math.random() * n);

/** 部屋の床から、ほかと重ならない位置を順に選んで置く */
function placeObjects(rooms) {
    const placed = [];
    const place = (kind) => {
        for (let attempt = 0; attempt < 50; attempt++) {
            const room = rooms[random(rooms.length)];
            const spot = { kind, x: room.x + 1 + random(room.w - 1), y: room.y + 1 + random(room.h - 1) };
            if (placed.some((p) => Math.hypot(p.x - spot.x, p.y - spot.y) < 4)) continue;
            placed.push(spot);
            return;
        }
    };
    place('stairs');
    for (let i = 0; i < ENEMY_COUNT; i++) place(i % ENEMY_KINDS);

    const [stairs, ...enemies] = placed;
    return { stairs, enemies };
}

function draw(ctx, sprites, { cells, stairs, enemies }) {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#0b4a33';
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    cells.forEach((line, y) => line.forEach((cell, x) => {
        if (cell === WALL) return;
        const left = (x + 1) * TILE;
        const top = (y + 1) * TILE;
        ctx.fillStyle = (x + y) % 2 ? '#c4efc9' : '#b6e6bd';
        ctx.fillRect(left, top, TILE, TILE);
        if (!cells[y - 1]?.[x]) {
            ctx.fillStyle = '#2f8f63';
            ctx.fillRect(left, top - TILE * 0.6, TILE, TILE * 0.6);
        }
    }));

    const stairLeft = (stairs.x + 1) * TILE;
    const stairTop = (stairs.y + 1) * TILE;
    ['#0b4a33', '#1d6b4a', '#2f8f63', '#5fb98a'].forEach((color, i) => {
        ctx.fillStyle = color;
        ctx.fillRect(stairLeft + (i * TILE) / 4, stairTop, TILE / 4, TILE);
    });

    for (const { kind, x, y } of enemies) {
        ctx.drawImage(
            sprites, kind * SPRITE, 0, SPRITE, SPRITE,
            (x + 1) * TILE - DRAW_SIZE / 2, (y + 1) * TILE - DRAW_SIZE / 2, DRAW_SIZE, DRAW_SIZE,
        );
    }
}

function createFloor() {
    const { cells, rooms } = generateDungeon(COLS, ROWS);
    return { cells, ...placeObjects(rooms) };
}

export function RogueScene() {
    const canvasRef = useRef(null);
    const [floor, setFloor] = useState(createFloor);

    useEffect(() => {
        let cancelled = false;
        const sprites = new Image();
        sprites.src = '/images/projects/rogue/enemies.png';
        sprites.decode().then(() => {
            if (!cancelled) draw(canvasRef.current.getContext('2d'), sprites, floor);
        });
        return () => { cancelled = true; };
    }, [floor]);

    return (
        <>
            <canvas
                ref={canvasRef}
                className="scene-rogue"
                width={(COLS + 2) * TILE}
                height={(ROWS + 2) * TILE}
                role="img"
                aria-label="自動生成されたダンジョンの見取り図。部屋のあちこちに敵がいます。"
            />
            <button type="button" className="scene-button" onClick={() => setFloor(createFloor())}>
                ダンジョンをつくり直す
            </button>
        </>
    );
}
