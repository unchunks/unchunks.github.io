/**
 * src/pages/NotFound.jsx — 存在しない URL を開いたとき
 */
import React from 'react';
import { Button }       from '../components/ui/Button';
import { usePageTitle } from '../hooks/usePageTitle';

export default function NotFound() {
    usePageTitle('ページが見つかりません');

    return (
        <main className="page">
            <h1 className="title-l page-title">ページが見つかりません</h1>
            <div className="message">
                <p>URL が変わったか、ページが削除された可能性があります。</p>
                <Button href="/projects">作品を見る</Button>
            </div>
        </main>
    );
}
