/**
 * PageLayout.jsx
 * 全ページ共通の枠（ヘッダー・フッター・なめらかスクロール）。
 * App.jsx の router が全ページをこの中に表示するので、各ページで呼び出す必要はありません。
 */
import React, { useEffect } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import Lenis from 'lenis';

import { Navigation } from './Navigation';
import { Footer }     from './Footer';

export function PageLayout({ navPages }) {
    const { pathname } = useLocation();

    // ページごとに作り直し、前のページのスクロールの勢いを持ち越さない
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const lenis = new Lenis({ autoRaf: true });
        return () => lenis.destroy();
    }, [pathname]);

    return (
        <>
            <Navigation pages={navPages} />
            <Outlet />
            <Footer />
            <ScrollRestoration />
        </>
    );
}
