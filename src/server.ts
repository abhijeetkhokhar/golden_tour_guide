import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

// Leftover WordPress URLs that Google still knows about → homepage.
const LEGACY_TO_HOME = [
  /^\/hello-world\/?$/,
  /^\/category\//,
  /^\/author\//,
  /^\/metform-form\//,
  /^\/feed\/?$/,
  /^\/comments\/feed\/?$/,
  /^\/wp-login\.php$/,
  /^\/wp-admin(\/|$)/,
  /^\/(post|page|category|author|metform-form)-sitemap\.xml$/,
  /^\/(sitemap_index|wp-sitemap)\.xml$/,
];

function permanentRedirect(url: URL, pathname: string) {
  return new Response(null, {
    status: 301,
    headers: { location: `${pathname}${url.search}` },
  });
}

/**
 * SEO redirects, done before rendering so they are true 301s:
 *  - old WordPress-only URLs go to the homepage (or the sitemap)
 *  - pages are served with a trailing slash like the old site (/about-us → /about-us/)
 */
function seoRedirect(request: Request): Response | null {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const url = new URL(request.url);
  const path = url.pathname;

  if (/^\/(sitemap_index|wp-sitemap|page-sitemap)\.xml$/.test(path)) {
    return permanentRedirect(url, "/sitemap.xml");
  }
  if (LEGACY_TO_HOME.some((re) => re.test(path))) {
    return new Response(null, { status: 301, headers: { location: "/" } });
  }

  const lastSegment = path.split("/").pop() ?? "";

  // Old WordPress files (/wp-content/uploads/…, /wp-includes/…) and any other file-like URL
  // that isn't a real static file: answer 404 directly instead of letting the router add a slash.
  if (path.startsWith("/wp-content/") || path.startsWith("/wp-includes/") || path === "/xmlrpc.php") {
    return new Response("Not found", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  }
  const isInternal = path.startsWith("/_serverFn") || path.startsWith("/_build") || path.startsWith("/assets/");
  if (path !== "/" && !path.endsWith("/") && !lastSegment.includes(".") && !isInternal) {
    return permanentRedirect(url, `${path}/`);
  }
  return null;
}

/** The site's one official address. www and http are folded into it. */
const PRODUCTION_HOST = "goldentourguide.com";

/** www.goldentourguide.com → https://goldentourguide.com (permanent), in case the hosting setting is missed. */
function hostRedirect(request: Request): Response | null {
  const url = new URL(request.url);
  if (url.hostname !== `www.${PRODUCTION_HOST}`) return null;
  return new Response(null, {
    status: 301,
    headers: { location: `https://${PRODUCTION_HOST}${url.pathname}${url.search}` },
  });
}

/** Keep preview copies (*.vercel.app) out of Google so they never compete with the real domain. */
function markPreviewNoIndex(request: Request, response: Response): Response {
  const host = new URL(request.url).hostname;
  if (!host.endsWith(".vercel.app")) return response;
  const headers = new Headers(response.headers);
  headers.set("X-Robots-Tag", "noindex, nofollow");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const wwwRedirect = hostRedirect(request);
    if (wwwRedirect) return wwwRedirect;
    const redirect = seoRedirect(request);
    if (redirect) return markPreviewNoIndex(request, redirect);
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return markPreviewNoIndex(request, await normalizeCatastrophicSsrResponse(response));
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
