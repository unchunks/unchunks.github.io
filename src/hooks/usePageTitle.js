import { useEffect } from 'react';
import { SITE_DATA } from '../data';

/** ブラウザのタブに出るページ名を設定する */
export function usePageTitle(title) {
    useEffect(() => {
        const { name, role } = SITE_DATA.profile;
        document.title = title ? `${title} | ${name}` : `${name} | ${role}`;
    }, [title]);
}
