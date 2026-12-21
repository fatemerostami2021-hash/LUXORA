// Set NEXT_PUBLIC_SITE_URL in Vercel (Settings > Environment Variables) to your real domain, e.g. https://luxora.com
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
