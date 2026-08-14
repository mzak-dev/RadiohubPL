import { base } from '$app/paths';
import { PUBLIC_SITE_URL } from '$env/static/public';

export const prerender = true;

/**
 * Generated from the deploy origin + base rather than hardcoded. The previous
 * sitemap.xml pointed at http://www.Radiohub.io/index.html — a domain that was never
 * wired up, over http, at a path that no longer exists.
 */
export function GET() {
	const loc = `${PUBLIC_SITE_URL}${base}/`;
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
	<url>
		<loc>${loc}</loc>
		<changefreq>weekly</changefreq>
		<priority>1.0</priority>
	</url>
</urlset>
`;

	return new Response(body, { headers: { 'content-type': 'application/xml' } });
}
