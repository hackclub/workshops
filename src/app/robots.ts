import type { MetadataRoute } from 'next';
import { abs } from '../lib/site';

// Everyone is welcome to read and index the guides: search engines, and the programs people use to read the web for them.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: abs('/sitemap.xml') };
}
