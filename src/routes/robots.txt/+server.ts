import { base } from '$app/paths';
import { PUBLIC_SITE_URL } from '$env/static/public';

export const prerender = true;

export function GET() {
	const body = `User-agent: *
Allow: /

Sitemap: ${PUBLIC_SITE_URL}${base}/sitemap.xml
`;

	return new Response(body, { headers: { 'content-type': 'text/plain' } });
}
