/**
 * Button.jsx
 *
 * Usage:
 *   <Button href="/projects">作品を見る</Button>
 *   <Button href="https://..." variant="outline">GitHub</Button>
 *
 * http から始まる href は新しいタブで開きます。
 */
import React from 'react';
import { Link } from 'react-router-dom';

export function Button({ href, variant = 'solid', children }) {
    const className = `button button-${variant}`;

    if (href.startsWith('http')) {
        return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
    }
    return <Link to={href} className={className}>{children}</Link>;
}
