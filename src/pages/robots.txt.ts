import { site } from "@/content/site";
export const GET = () => new Response(`User-agent: *
Allow: /
Disallow: /thanks
Sitemap: ${site.url}/sitemap.xml
`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
