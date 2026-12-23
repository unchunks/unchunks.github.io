/**
 * Callout.jsx — 記事の中で補足や注意を目立たせる枠
 *
 * Usage:
 *   <Callout color="green" label="コツ">本文</Callout>
 *
 * color: 'green' | 'blue' | 'red' | 'yellow'
 */
import React from 'react';

export function Callout({ color = 'green', label, children }) {
    return (
        <div className={`callout callout-${color}`}>
            <p className="callout-label">{label}</p>
            <p>{children}</p>
        </div>
    );
}
