/**
 * src/pages/ProjectDetail.jsx
 * /projects/:id — 作品の詳細ページ
 * 本文は src/content/projects/ で管理します。
 */
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button }        from '../components/ui/Button';
import { ProjectVisual } from '../components/ui/ProjectVisual';
import { usePageTitle }  from '../hooks/usePageTitle';
import { SITE_DATA }     from '../data';
import NotFound          from './NotFound';

export default function ProjectDetail() {
    const { id } = useParams();
    const { projects } = SITE_DATA;
    const index = projects.findIndex((p) => p.id === id);
    const project = projects[index];
    usePageTitle(project?.title);

    if (!project) return <NotFound />;

    const next = projects[(index + 1) % projects.length];

    return (
        <main className="page">
            <div className="detail-head">
                <h1 className="title-l">{project.title}</h1>
                <ul className="tags">
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                <div className="actions">
                    {project.links?.map(({ label, url, type }) => (
                        <Button key={url} href={url} variant={type === 'play' ? 'solid' : 'outline'}>{label}</Button>
                    ))}
                </div>
            </div>

            <ProjectVisual project={project} />

            <article className="prose">
                {project.details ?? <p className="lead">{project.description}</p>}
            </article>

            <nav className="next-project" aria-label="次の作品">
                <p>次の作品</p>
                <Link to={`/projects/${next.id}`} className="title-l line-link">{next.title}</Link>
            </nav>
        </main>
    );
}
