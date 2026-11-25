// Global site data. Edit here, and it updates everywhere.

export const SITE_TITLE = 'Samir Salman';
export const SITE_DESCRIPTION =
	'Machine learning engineer from Rome, working on AI agent orchestration and agents that make a real difference.';

export const EMAIL = 'samirsalman.dev@gmail.com';

export const LINKS = {
	github: 'https://github.com/samirsalman',
	linkedin: 'https://www.linkedin.com/in/samir-salman-9bb92112a/',
	x: 'https://x.com/samirsalman_',
};

/** Prefix an internal path with the site's base (e.g. "/" or "/some-base/"). */
export function url(path = ''): string {
	const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
	return base + path.replace(/^\//, '');
}
