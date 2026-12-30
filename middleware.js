export const config = { matcher: "/" };

const TOUCH_CHECK_HTML = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404: NOT_FOUND</title></head><body style="margin:0;font-family:system-ui,sans-serif"><pre id="m" style="display:none;margin:16px">404: NOT_FOUND</pre><script>(function(){if(navigator.maxTouchPoints>0||"ontouchstart"in window){document.cookie="m_ok=1; path=/; max-age=2592000; SameSite=Lax";if(document.cookie.indexOf("m_ok=1")>-1){location.replace("/"+location.search+location.hash);return}}document.getElementById("m").style.display="block"})();</script><noscript>404: NOT_FOUND</noscript></body></html>`;

export default function middleware(req) {
  const ua = req.headers.get("user-agent") || "";
  const platform = req.headers.get("sec-ch-ua-platform") || "";

  const isPlatformMobile = /Android|iOS/i.test(platform);
  const isPlatformDesktop = /Windows|macOS|Linux/i.test(platform);
  const isUaMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
  const isUaDesktop = /Windows NT|Macintosh|X11|Linux x86_64/i.test(ua);

  if (isPlatformDesktop && isUaMobile) {
    return new Response("404: NOT_FOUND", { status: 404 });
  }

  const cookie = req.headers.get("cookie") || "";
  if (/(?:^|;\s*)m_ok=1(?:;|$)/.test(cookie)) {
    return;
  }

  if (isPlatformMobile || (isUaMobile && !isPlatformDesktop)) {
    return;
  }

  if (isPlatformDesktop || isUaDesktop) {
    return new Response(TOUCH_CHECK_HTML, {
      status: 404,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
      },
    });
  }

  return;
}
