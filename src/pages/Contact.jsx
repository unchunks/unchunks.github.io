/**
 * src/pages/Contact.jsx — SNS とストアへのリンク
 * リンクは data.jsx の links で管理します。
 */
import React from 'react';
import { usePageTitle } from '../hooks/usePageTitle';
import { SITE_DATA }    from '../data';

export default function Contact() {
    usePageTitle('連絡先');

    return (
        <main className="page">
            <h1 className="title-l page-title">連絡先</h1>
            <ul className="contact-list">
                {SITE_DATA.links.map(({ label, account, url }) => (
                    <li key={label}>
                        <a href={url} target="_blank" rel="noopener noreferrer">
                            <span className="title-m">{label}</span>
                            <span>{account}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </main>
    );
}
