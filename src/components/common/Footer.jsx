/**
 * Footer.jsx
 * リンクを追加したい場合は data.jsx の links を編集してください。
 */
import React from 'react';
import { SITE_DATA } from '../../data';
import { FallenLogo } from '../logo/FallenLogo';

export function Footer() {
    return (
        <footer className="page site-footer">
            <div className="footer-row">
                <ul className="nav-list">
                    {SITE_DATA.links.map(({ label, url }) => (
                        <li key={label}>
                            <a href={url} target="_blank" rel="noopener noreferrer" className="line-link">{label}</a>
                        </li>
                    ))}
                </ul>
                <p>&copy; {new Date().getFullYear()} {SITE_DATA.profile.name}</p>
            </div>
            <FallenLogo />
        </footer>
    );
}
