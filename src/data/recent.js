import { thoughts } from './thoughts';
import { projects } from './projects';
import { favorites } from './favorites';

// Date the addition on its source entry (YYYY-MM-DD). Same-day additions
// keep their source order, so the newest essay can be prepended as usual.
export const recent = [
    ...thoughts.filter(item => item.published).map(item => ({
        ...item, href: '/writing/' + item.slug,
    })),
    ...projects.map(item => ({ ...item, reloadDocument: true })),
    ...favorites.map(item => ({
        ...item, href: '/favorites/' + item.year + '?pick=' + item.id,
    })),
].filter(item => item.added && item.published !== false)
    .sort((a, b) => b.added.localeCompare(a.added))
    .slice(0, 2);
