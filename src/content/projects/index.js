/**
 * src/content/projects/index.js — 作品の一元管理
 *
 * 新しい作品を追加するには：
 *   1. _template.jsx をコピーして新しいファイルを作成 (例: mynewgame.jsx)
 *   2. 下でインポートして allProjects 配列に追加するだけ
 *
 * この配列の順に、トップと作品一覧に表示されます。
 */

import { reversist } from './reversist';
import { vialactea } from './vialactea';
import { rogue }     from './rogue';
// import { eneme }  from './eneme';

export const allProjects = [
    reversist,
    vialactea,
    rogue,
    // eneme,
];
