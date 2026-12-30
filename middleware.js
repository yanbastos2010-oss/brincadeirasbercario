export const config = { matcher: "/" };

export default function middleware(req) {
  const ua = req.headers.get("user-agent") || "";
  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
  const isDesktop = /Windows NT|Macintosh|X11|Linux x86_64/i.test(ua);
  if (isDesktop && !isMobile) {
    return new Response("404: NOT_FOUND", { status: 404 });
  }
  return;
}
