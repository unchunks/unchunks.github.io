/**
 * FallenLogo.jsx — ロゴの全ブロックを真下に落とした形。フッターの一番下に敷く。
 */
import React from 'react';
import { LOGO_ROWS, LOGO_COLORS } from './logoData';

const COLUMNS = LOGO_COLORS.map((color, x) => ({
    color,
    height: LOGO_ROWS.filter((row) => row[x] === '#').length,
}));

export function FallenLogo() {
    return (
        <svg className="fallen-logo" viewBox="0 0 55 9" shapeRendering="crispEdges" aria-hidden="true">
            {COLUMNS.map(({ color, height }, x) => (
                <rect key={x} x={x} y={9 - height} width="1" height={height} fill={color} />
            ))}
        </svg>
    );
}
