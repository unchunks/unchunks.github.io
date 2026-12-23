/**
 * FilterBar.jsx — 一覧をしぼり込むボタンの列。value が null のときは「すべて」。
 */
import React from 'react';

export function FilterBar({ label, options, value, onChange }) {
    return (
        <div className="filter" role="group" aria-label={label}>
            {[null, ...options].map((option) => (
                <button
                    key={option ?? 'all'}
                    type="button"
                    aria-pressed={value === option}
                    onClick={() => onChange(option)}
                >
                    {option ?? 'すべて'}
                </button>
            ))}
        </div>
    );
}
