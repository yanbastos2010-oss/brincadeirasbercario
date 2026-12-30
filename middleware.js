export const config = { matcher: "/" };

const TOUCH_CHECK_HTML = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404: NOT_FOUND</title></head><body style="margin:0;font-family:system-ui,sans-serif"><pre id="m" style="display:none;margin:16px">404: NOT_FOUND</pre><script>(function(){try{var bad=0,h=Object.prototype.hasOwnProperty;function g(o,k){try{var r=o&&Object.getPrototypeOf(o),d=r&&Object.getOwnPropertyDescriptor(r,k);return d&&d.get?d.get.call(o):o[k]}catch(e){bad=1;try{return o&&o[k]}catch(e2){return 0}}}var t=g(navigator,"maxTouchPoints"),p=String(g(navigator,"platform")||"");if(window.self!==window.top||window.name==="mobile-first-simulator"||window.__mfSpooferMain||window.__mfTouchEmulation||window.__mfMatchMedia||h.call(navigator,"maxTouchPoints")||h.call(navigator,"platform")||h.call(navigator,"userAgent")||(window.screen&&h.call(screen,"width"))||h.call(window,"frameElement")||/^Win/i.test(p))bad=1;if(!bad&&(t>0||"ontouchstart"in window)){document.cookie="m_ok=1; path=/; max-age=2592000; SameSite=Lax";if(document.cookie.indexOf("m_ok=1")>-1){location.replace("/"+location.search+location.hash);return}}}catch(e){}document.getElementById("m").style.display="block"})();</script><noscript>404: NOT_FOUND</noscript></body></html>`;

export default function middleware(req) {
  const ua = req.headers.get("user-agent") || "";
  const platform = req.headers.get("sec-ch-ua-platform") || "";

  const isPlatformMobile = /Android|iOS/i.test(platform);
  const isPlatformDesktop = /Windows|macOS|Linux|Chrome OS/i.test(platform);
  const isUaMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
  const isUaDesktop = /Windows NT|Macintosh|X11|Linux x86_64|CrOS/i.test(ua);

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
