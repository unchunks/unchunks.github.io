/**
 * App.jsx — ページの登録
 *
 * ページを追加するには：
 *   1. src/pages/ に新しいファイルを作成（例: About.jsx）
 *   2. 下の NAV_PAGES に1行追加（ヘッダーにも自動で表示される）
 *      ヘッダーに出したくないページは router の children に直接書く
 */
import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import { PageLayout } from './components/common/PageLayout';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

const NAV_PAGES = [
    { path: '/projects', label: '作品',   element: <Projects /> },
    { path: '/blog',     label: '開発記', element: <Blog />     },
    { path: '/contact',  label: '連絡先', element: <Contact />  },
];

const router = createBrowserRouter([
    {
        element: <PageLayout navPages={NAV_PAGES} />,
        children: [
            { path: '/', element: <Home /> },
            { path: '/projects/:id', element: <ProjectDetail /> },
            ...NAV_PAGES.map(({ path, element }) => ({ path, element })),
            { path: '*', element: <NotFound /> },
        ],
    },
]);

export default function App() {
    return <RouterProvider router={router} />;
}
