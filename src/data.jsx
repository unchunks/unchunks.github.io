/**
 * data.jsx — サイト全体の設定
 *
 * プロフィールと外部リンクをここで一元管理します。
 * 作品や記事は src/content/ 配下のファイルで管理してください。
 */

import { allProjects } from './content/projects';
import { allPosts }    from './content/posts';

export const SITE_DATA = {
    profile: {
        name: 'unchunks',
        role: 'Game Developer',
        /** トップの見出し。配列の区切りで改行される */
        headline: ['ストレスフリーに楽しく遊べる', 'ゲームをつくっています'],
        bio: 'Unity や Unreal Engine などで開発しています。ゲーム会社に就職することを目標に奮闘中です。',
        tools: ['Unity', 'C#', 'Unreal Engine', 'C++'],
    },

    /** 連絡先ページとフッターに、この順で表示される */
    links: [
        { label: 'GitHub',  account: '@unchunks',          url: 'https://github.com/unchunks' },
        { label: 'X',       account: '@unchunks_dev',      url: 'https://x.com/unchunks_dev' },
        { label: 'Steam',   account: 'developer/unchunks', url: 'https://store.steampowered.com/developer/unchunks' },
        { label: 'itch.io', account: 'unchunks.itch.io',   url: 'https://unchunks.itch.io' },
    ],

    // --- Content (src/content/ 配下で管理) ---
    projects: allProjects,
    posts:    allPosts,
};
