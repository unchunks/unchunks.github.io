/**
 * PostList.jsx — 開発記の一覧（トップと開発記ページで共用）
 */
import React from 'react';

export function PostList({ posts }) {
    return (
        <ul className="post-list">
            {posts.map((post) => (
                <li key={post.id} className="post">
                    <p className="post-meta">
                        <time dateTime={post.date}>{post.date}</time>
                        <span>{post.category}</span>
                    </p>
                    <div>
                        <h3 className="title-s">{post.title}</h3>
                        <p>{post.excerpt}</p>
                    </div>
                </li>
            ))}
        </ul>
    );
}
