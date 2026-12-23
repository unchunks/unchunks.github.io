/**
 * src/pages/Projects.jsx — 作品一覧
 * 新しい作品は src/content/projects/ に追加するだけで表示されます。
 */
import React, { useState } from 'react';
import { FilterBar }    from '../components/ui/FilterBar';
import { ProjectList }  from '../components/ui/ProjectList';
import { usePageTitle } from '../hooks/usePageTitle';
import { SITE_DATA }    from '../data';

export default function Projects() {
    usePageTitle('作品');
    const [tag, setTag] = useState(null);

    const tags = [...new Set(SITE_DATA.projects.flatMap((p) => p.tags))];
    const projects = tag ? SITE_DATA.projects.filter((p) => p.tags.includes(tag)) : SITE_DATA.projects;

    return (
        <main className="page">
            <h1 className="title-l page-title">作品</h1>
            <FilterBar label="タグでしぼり込む" options={tags} value={tag} onChange={setTag} />
            <ProjectList projects={projects} />
        </main>
    );
}
