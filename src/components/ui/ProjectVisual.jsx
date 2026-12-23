/**
 * ProjectVisual.jsx — 作品の絵。project.visual がなければタイトルだけの面になる。
 */
import React from 'react';

export function ProjectVisual({ project, children }) {
    return (
        <div className="visual">
            {project.visual ?? <p className="visual-title">{project.title}</p>}
            {children}
        </div>
    );
}
