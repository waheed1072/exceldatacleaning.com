// Step 1 of the admin editor's "Sign in with GitHub": send the user to GitHub to approve access.
// Needs GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET set in Vercel (Settings > Environment Variables).
import { randomBytes } from "crypto";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request) {
  const clientId = process.env.GITHUB_CLIENT_ID;
  if (!clientId) {
    return new NextResponse(
      "GitHub sign-in is not set up yet: GITHUB_CLIENT_ID is missing in Vercel. Use 'Sign in with token' meanwhile.",
      { status: 500 }
    );
  }
  const state = randomBytes(16).toString("hex");
  const callback = new URL("/api/callback/", request.url).toString();
  const url = new URL("https://github.com/login/oauth/authorize");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", callback);
  url.searchParams.set("scope", "repo,user");
  url.searchParams.set("state", state);
  const res = NextResponse.redirect(url.toString());
  res.cookies.set("cms_oauth_state", state, { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 600 });
  return res;
}
