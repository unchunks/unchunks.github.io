/**
 * Navigation.jsx
 * ページの一覧は App.jsx の NAV_PAGES から渡されます。
 */
import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { SITE_DATA } from '../../data';

export function Navigation({ pages }) {
    const { pathname } = useLocation();
    const { name, role } = SITE_DATA.profile;

    return (
        <header className="page site-header">
            {/* トップページはすぐ下に巨大なロゴがあるので、ここでは肩書きだけを出す */}
            {pathname === '/' ? (
                <p>{role}</p>
            ) : (
                <Link to="/" className="site-logo">
                    <img src="/images/unchunks_logo_55_9.svg" alt={`${name} トップへ`} />
                </Link>
            )}
            <nav aria-label="メイン">
                <ul className="nav-list">
                    {pages.map(({ path, label }) => (
                        <li key={path}>
                            <NavLink to={path} className="line-link">{label}</NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}
