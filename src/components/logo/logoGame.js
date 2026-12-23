/**
 * logoGame.js — ロゴを撃ち崩すミニゲーム本体（React 非依存）
 *
 * 座標の単位は「ロゴの1ドット」。横幅は常に 55 で、縦は canvas の高さから決まる。
 * ブロックの状態: home（ロゴの位置） → fall → rest（床に積もる） → back → home
 */
import { LOGO_ROWS, LOGO_COLORS, SHIP_ROWS } from './logoData';

const COLS = 55;
const GRAVITY = 95;
const BULLET_SPEED = 80;
const FIRE_INTERVAL = 0.13;
const BLAST_RADIUS = 1.8;
const KEY_SPEED = 48;
const RESTORE_AFTER = 5; // 操作が止まってからロゴが元に戻るまでの秒数

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const colorAt = (x) => LOGO_COLORS[clamp(Math.round(x), 0, COLS - 1)];
const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

export function createLogoGame(canvas, { animate, onChange }) {
    const ctx = canvas.getContext('2d');
    const heights = new Array(COLS).fill(0); // 列ごとに積もった段数
    const keys = new Set();
    const ship = { x: 16, targetX: 16, y: 0 }; // x は弾の出る位置

    let unit = 1;       // 1ドットの大きさ（デバイスピクセル）
    let rows = 0;       // canvas の高さ（ドット数）
    let shipCell = 1;   // 自機の1ドットの大きさ（デバイスピクセル）
    let bullets = [];
    let firing = false;
    let cooldown = 0;
    let quiet = 0;      // 最後の操作からの秒数
    let elapsed = null; // 撃ち始めてからの秒数（null = 計測していない）
    let frame = 0;
    let lastTime = 0;
    let visible = true;
    let demoTimer = 0;

    const blocks = LOGO_ROWS.flatMap((row, y) =>
        [...row].flatMap((dot, x) =>
            dot === '#' ? [{ homeX: x, homeY: y, x, y, vx: 0, vy: 0, state: 'home' }] : [],
        ),
    );

    const shipWidth = () => (SHIP_ROWS[0].length * shipCell) / unit;
    /** 機体の左端。弾は端の列まで届かせつつ、機体は画面からはみ出させない */
    const shipLeft = () => clamp(ship.x - shipWidth() / 2, 0, COLS - shipWidth());
    const countLeft = () => blocks.filter((b) => b.state === 'home' || b.state === 'back').length;

    /* ── 操作 ─────────────────────────────── */

    function shoot() {
        bullets.push({ x: ship.x - 0.5, y: ship.y - 1 });
    }

    function userShoot() {
        elapsed ??= 0;
        shoot();
    }

    function hit(bullet) {
        for (const b of blocks) {
            if (b.state !== 'home') continue;
            const dx = b.x - bullet.x;
            const dy = b.y - bullet.y;
            if (Math.hypot(dx, dy) > BLAST_RADIUS) continue;
            b.state = 'fall';
            b.vx = dx * 7 + (Math.random() - 0.5) * 22;
            b.vy = dy * 4 - 12 - Math.random() * 16;
        }
        const left = countLeft();
        onChange({ left, time: left === 0 ? elapsed : null });
        if (left === 0) elapsed = null;
    }

    function restore() {
        heights.fill(0);
        elapsed = null;
        for (const b of blocks) {
            if (b.state === 'home') continue;
            Object.assign(b, { state: 'back', fromX: b.x, fromY: b.y, t: -b.homeX * 0.022 - Math.random() * 0.25 });
        }
        onChange({ left: null, time: null });
        wake();
    }

    /* ── 更新 ─────────────────────────────── */

    function land(b) {
        let col = clamp(Math.round(b.x), 0, COLS - 1);
        // 隣が2段以上低ければ転がり落ちる
        for (;;) {
            const next = [col - 1, col + 1].find((c) => c >= 0 && c < COLS && heights[c] <= heights[col] - 2);
            if (next === undefined) break;
            col = next;
        }
        heights[col] += 1;
        Object.assign(b, { state: 'rest', x: col, y: rows - heights[col] });
    }

    function updateBlock(b, dt) {
        if (b.state === 'fall') {
            b.vy += GRAVITY * dt;
            b.x += b.vx * dt;
            b.y += b.vy * dt;
            if (b.x < 0 || b.x > COLS - 1) {
                b.x = clamp(b.x, 0, COLS - 1);
                b.vx *= -0.5;
            }
            if (b.vy > 0 && b.y >= rows - 1 - heights[Math.round(b.x)]) land(b);
        } else if (b.state === 'back') {
            b.t += dt / 0.6;
            const p = easeInOut(clamp(b.t, 0, 1));
            b.x = b.fromX + (b.homeX - b.fromX) * p;
            b.y = b.fromY + (b.homeY - b.fromY) * p;
            if (b.t >= 1) Object.assign(b, { state: 'home', x: b.homeX, y: b.homeY });
        }
    }

    function updateBullets(dt) {
        const steps = Math.ceil(BULLET_SPEED * dt * 2);
        bullets = bullets.filter((bullet) => {
            for (let i = 0; i < steps; i++) {
                bullet.y -= (BULLET_SPEED * dt) / steps;
                const touched = blocks.some(
                    (b) => b.state === 'home' && Math.abs(b.x - bullet.x) < 0.8 && Math.abs(b.y - bullet.y) < 0.8,
                );
                if (touched) {
                    hit(bullet);
                    return false;
                }
            }
            return bullet.y > -2;
        });
    }

    function updateShip(dt) {
        const dir = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0);
        ship.targetX = clamp(ship.targetX + dir * KEY_SPEED * dt, 0.5, COLS - 0.5);
        ship.x += (ship.targetX - ship.x) * (1 - Math.exp(-dt * 20));

        // 積もったブロックの上に乗る
        const under = heights.slice(Math.floor(shipLeft()), Math.ceil(shipLeft() + shipWidth()));
        const targetY = rows - shipWidth() - 0.6 - Math.max(0, ...under);
        ship.y += (targetY - ship.y) * (1 - Math.exp(-dt * 12));
        return Math.abs(ship.targetX - ship.x) > 0.01 || Math.abs(targetY - ship.y) > 0.01;
    }

    function tick(now) {
        const dt = Math.min(0.033, (now - lastTime) / 1000);
        lastTime = now;
        frame = 0;

        const shipMoving = updateShip(dt);
        cooldown -= dt;
        if ((firing || keys.has('fire')) && cooldown <= 0) {
            userShoot();
            cooldown = FIRE_INTERVAL;
        }
        if (elapsed !== null) elapsed += dt;
        updateBullets(dt);
        blocks.forEach((b) => updateBlock(b, dt));

        const busy = firing || keys.size > 0 || bullets.length > 0 || shipMoving;
        const broken = blocks.some((b) => b.state !== 'home');
        quiet = busy ? 0 : quiet + dt;
        if (quiet > RESTORE_AFTER && blocks.some((b) => b.state === 'rest')) {
            quiet = 0;
            restore();
        }

        draw();
        if (busy || broken) wake();
    }

    /** 動くものがあるときだけループを回す */
    function wake() {
        if (frame || !visible) return;
        if (performance.now() - lastTime > 100) lastTime = performance.now();
        frame = requestAnimationFrame(tick);
    }

    /* ── 描画 ─────────────────────────────── */

    function fillDot(x, y, size, gap) {
        const left = Math.round(x * size);
        const top = Math.round(y * size);
        ctx.fillRect(left, top, Math.round((x + 1) * size) - left - gap, Math.round((y + 1) * size) - top - gap);
    }

    function draw() {
        const gap = Math.max(1, Math.round(unit * 0.05));
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (const b of blocks) {
            ctx.fillStyle = LOGO_COLORS[b.homeX];
            fillDot(b.x, b.y, unit, gap);
        }

        for (const bullet of bullets) {
            ctx.fillStyle = colorAt(bullet.x);
            fillDot(bullet.x, bullet.y, unit, 0);
        }

        const originX = Math.round(shipLeft() * unit);
        const originY = Math.round(ship.y * unit);
        const tint = colorAt(ship.x);
        SHIP_ROWS.forEach((row, y) =>
            [...row].forEach((dot, x) => {
                if (dot === '.') return;
                ctx.fillStyle = dot === '#' ? '#000' : tint;
                ctx.fillRect(originX + x * shipCell, originY + y * shipCell, shipCell, shipCell);
            }),
        );
    }

    /* ── イベント ─────────────────────────── */

    function resize() {
        const ratio = window.devicePixelRatio || 1;
        const before = rows;
        canvas.width = Math.round(canvas.clientWidth * ratio);
        canvas.height = Math.round(canvas.clientHeight * ratio);
        unit = canvas.width / COLS;
        rows = canvas.height / unit;
        shipCell = Math.max(Math.round(unit / 4), Math.round(3 * ratio));
        for (const b of blocks) {
            if (b.state === 'rest') b.y += rows - before;
        }
        ship.y += rows - before;
        draw();
        wake();
    }

    function follow(event) {
        const box = canvas.getBoundingClientRect();
        ship.targetX = ((event.clientX - box.left) / box.width) * COLS;
        quiet = 0;
        wake();
    }

    function onPointerDown(event) {
        if (event.button !== 0) return;
        cancelDemo();
        canvas.setPointerCapture(event.pointerId);
        firing = true;
        cooldown = 0;
        follow(event);
    }

    function stopFiring() {
        firing = false;
    }

    const KEY_ACTIONS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', Space: 'fire' };

    function onKeyDown(event) {
        const action = KEY_ACTIONS[event.code];
        if (!action || event.ctrlKey || event.metaKey || event.altKey) return;
        event.preventDefault();
        cancelDemo();
        keys.add(action);
        wake();
    }

    function onKeyUp(event) {
        keys.delete(KEY_ACTIONS[event.code]);
    }

    function onBlur() {
        keys.clear();
        firing = false;
    }

    function cancelDemo() {
        clearTimeout(demoTimer);
    }

    /* ── 起動 ─────────────────────────────── */

    const listeners = [
        ['pointermove', follow],
        ['pointerdown', onPointerDown],
        ['pointerup', stopFiring],
        ['pointercancel', stopFiring],
        ['keydown', onKeyDown],
        ['keyup', onKeyUp],
        ['blur', onBlur],
    ];
    listeners.forEach(([type, handler]) => canvas.addEventListener(type, handler));

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const viewObserver = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        wake();
    });
    viewObserver.observe(canvas);

    resize();
    ship.y = rows - shipWidth() - 0.6;

    if (animate) {
        // 崩れた状態から始めてロゴに組み上げ、最後に1発だけ撃って遊べることを見せる
        [...blocks].reverse().forEach((b) => {
            heights[b.homeX] += 1;
            Object.assign(b, { state: 'rest', y: rows - heights[b.homeX] });
        });
        draw();
        demoTimer = setTimeout(() => {
            restore();
            demoTimer = setTimeout(() => {
                shoot();
                wake();
            }, 2600);
        }, 350);
    }

    return {
        restore,
        destroy() {
            cancelDemo();
            cancelAnimationFrame(frame);
            resizeObserver.disconnect();
            viewObserver.disconnect();
            listeners.forEach(([type, handler]) => canvas.removeEventListener(type, handler));
        },
    };
}
