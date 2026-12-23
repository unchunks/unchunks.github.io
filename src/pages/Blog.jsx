/**
 * src/pages/Blog.jsx — 開発記の一覧
 * 記事は src/content/posts/ に追加するだけで自動的に表示されます。
 */
import React, { useState } from 'react';
import { Button }       from '../components/ui/Button';
import { FilterBar }    from '../components/ui/FilterBar';
import { PostList }     from '../components/ui/PostList';
import { usePageTitle } from '../hooks/usePageTitle';
import { SITE_DATA }    from '../data';

export default function Blog() {
    usePageTitle('開発記');
    const [category, setCategory] = useState(null);

    const categories = [...new Set(SITE_DATA.posts.map((p) => p.category))];
    const posts = category ? SITE_DATA.posts.filter((p) => p.category === category) : SITE_DATA.posts;

    return (
        <main className="page">
            <h1 className="title-l page-title">開発記</h1>
            {posts.length > 0 ? (
                <>
                    <FilterBar label="カテゴリでしぼり込む" options={categories} value={category} onChange={setCategory} />
                    <PostList posts={posts} />
                </>
            ) : (
                <div className="message">
                    <p>記事はまだありません。開発の記録と学びを、ここに書いていきます。</p>
                    <Button href="/projects">作品を見る</Button>
                </div>
            )}
        </main>
    );
}
