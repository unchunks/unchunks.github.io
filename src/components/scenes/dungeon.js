/**
 * dungeon.js — Rogue の「区域分割法」（AreaDivide.cpp）を移植したダンジョン生成
 *
 * マップを区域に分割 → 各区域に部屋を置く → 部屋を貫く通路と区域の境目の通路を引く
 * → 行き止まりを消す
 */
export const WALL = 0;
export const FLOOR = 1;

const AREA_MIN = 8;
const AREA_MAX = 10;
const ROOM_MARGIN = 2;

const random = (n) => Math.floor(Math.random() * n);

function divide(areas, area) {
    if (areas.length > AREA_MAX) return;

    const rest = { ...area };
    if (area.w > area.h) {
        const w = Math.floor(area.w / (random(3) + 2));
        Object.assign(rest, { x: area.x + w, w: area.w - w });
        if (w < AREA_MIN || rest.w < AREA_MIN) return;
        area.w = w;
    } else {
        const h = Math.floor(area.h / (random(3) + 2));
        Object.assign(rest, { y: area.y + h, h: area.h - h });
        if (h < AREA_MIN || rest.h < AREA_MIN) return;
        area.h = h;
    }
    areas.push(rest);

    for (const part of [area, rest]) {
        if (part.w > 20 || part.h > 20 || random(2)) divide(areas, part);
    }
}

function eraseDeadEnds(cells, aisles) {
    let erased = true;
    while (erased) {
        erased = false;
        for (const [x, y] of aisles) {
            if (cells[y][x] === WALL) continue;
            const exits = [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].filter(([cx, cy]) => cells[cy]?.[cx]);
            if (exits.length > 1) continue;
            cells[y][x] = WALL;
            erased = true;
        }
    }
}

export function generateDungeon(width, height) {
    let areas;
    do {
        areas = [{ x: 0, y: 0, w: width, h: height }];
        divide(areas, areas[0]);
    } while (areas.length < 6);

    const cells = Array.from({ length: height }, () => new Array(width).fill(WALL));
    const aisles = [];
    const rooms = areas.map((area) => {
        const room = {
            x: area.x + ROOM_MARGIN,
            y: area.y + ROOM_MARGIN,
            w: area.w - ROOM_MARGIN * 2,
            h: area.h - ROOM_MARGIN * 2,
        };
        const aisleX = room.x + 1 + random(room.w - 2);
        const aisleY = room.y + 1 + random(room.h - 2);
        for (let y = area.y; y < area.y + area.h; y++) aisles.push([aisleX, y], [area.x + area.w - 1, y]);
        for (let x = area.x; x < area.x + area.w; x++) aisles.push([x, aisleY], [x, area.y + area.h - 1]);
        return room;
    });

    for (const [x, y] of aisles) cells[y][x] = FLOOR;
    for (const room of rooms) {
        for (let y = room.y; y < room.y + room.h; y++) cells[y].fill(FLOOR, room.x, room.x + room.w);
    }
    const isRoom = ([x, y]) => rooms.some((r) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h);
    eraseDeadEnds(cells, aisles.filter((cell) => !isRoom(cell)));

    return { cells, rooms };
}
