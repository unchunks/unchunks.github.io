/**
 * ProjectList.jsx — 作品を1本ずつ大きく見せる一覧（トップと作品ページで共用）
 * project オブジェクトの形は src/content/projects/ を参照。
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from './Button';
import { ProjectVisual } from './ProjectVisual';

function ProjectItem({ project }) {
    const detailUrl = `/projects/${project.id}`;
    const playLink = project.links?.find((link) => link.type === 'play');

    return (
        <article className="project">
            <ProjectVisual project={project}>
                {/* 絵のどこを押しても詳細へ。同じリンクが下にもあるのでキーボード操作からは外す */}
                <Link to={detailUrl} className="visual-link" tabIndex={-1} aria-hidden="true" />
            </ProjectVisual>
            <div className="project-text">
                <h3 className="title-m">
                    <Link to={detailUrl} className="line-link">{project.title}</Link>
                </h3>
                <div>
                    <p>{project.description}</p>
                    <ul className="tags">
                        {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                </div>
                <div className="actions">
                    {playLink && <Button href={playLink.url}>{playLink.label}</Button>}
                    <Button href={detailUrl} variant="outline">詳しく見る</Button>
                </div>
            </div>
        </article>
    );
}

export function ProjectList({ projects }) {
    return (
        <div className="project-list">
            {projects.map((project) => <ProjectItem key={project.id} project={project} />)}
        </div>
    );
}
