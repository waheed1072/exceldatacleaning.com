// Step 2 of "Sign in with GitHub": swap GitHub's one-time code for a token and hand it to the editor window.
export const dynamic = "force-dynamic";

function page(status, content) {
  // The editor listens for these messages (the Decap / Sveltia CMS sign-in protocol).
  const message = `authorization:github:${status}:${JSON.stringify(content)}`;
  const html = `<!doctype html><html><body><p>${status === "success" ? "Signed in. You can close this window." : "Sign-in failed. Close this window and try again."}</p>
<script>
(function () {
  var msg = ${JSON.stringify(message)};
  function receive(e) {
    if (e.origin !== window.location.origin) return;
    window.opener.postMessage(msg, e.origin);
    window.removeEventListener("message", receive, false);
    setTimeout(function () { window.close(); }, 500);
  }
  window.addEventListener("message", receive, false);
  if (window.opener) window.opener.postMessage("authorizing:github", window.location.origin);
})();
</script></body></html>`;
  return new Response(html, { status: 200, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}

export async function GET(request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookieState = request.headers.get("cookie")?.match(/(?:^|;\s*)cms_oauth_state=([^;]+)/)?.[1];
  if (!code || !state || state !== cookieState) return page("error", { message: "Invalid sign-in request." });

  try {
    const res = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
      }),
    });
    const data = await res.json();
    if (!data.access_token) return page("error", { message: data.error_description || "No token returned." });
    return page("success", { token: data.access_token, provider: "github" });
  } catch {
    return page("error", { message: "Could not reach GitHub." });
  }
}
