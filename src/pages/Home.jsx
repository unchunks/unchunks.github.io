/**
 * src/pages/Home.jsx — トップページ
 */
import React from 'react';
import { LogoStage }    from '../components/logo/LogoStage';
import { ProjectList }  from '../components/ui/ProjectList';
import { PostList }     from '../components/ui/PostList';
import { usePageTitle } from '../hooks/usePageTitle';
import { SITE_DATA }    from '../data';

export default function Home() {
    usePageTitle();
    const { headline, bio, tools } = SITE_DATA.profile;
    const latestPosts = SITE_DATA.posts.slice(0, 3);

    return (
        <main className="page">
            <LogoStage />

            <section className="intro">
                <h1 className="title-m">
                    {headline.map((line) => <span key={line} className="headline-line">{line}</span>)}
                </h1>
                <div>
                    <p>{bio}</p>
                    <ul className="tags">
                        {tools.map((tool) => <li key={tool}>{tool}</li>)}
                    </ul>
                </div>
            </section>

            <section className="home-section">
                <h2 className="title-l">作品</h2>
                <ProjectList projects={SITE_DATA.projects} />
            </section>

            {latestPosts.length > 0 && (
                <section className="home-section">
                    <h2 className="title-l">開発記</h2>
                    <PostList posts={latestPosts} />
                </section>
            )}
        </main>
    );
}
