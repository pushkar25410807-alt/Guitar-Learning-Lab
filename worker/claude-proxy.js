/* Optional private proxy for Guitar Learning Lab (Cloudflare Worker).
   Keeps your Anthropic API key on Cloudflare instead of on the phone.
   Secrets to set:  ANTHROPIC_API_KEY  (required)   APP_TOKEN (optional: the app sends it as x-app-token)
   Variable:        ALLOWED_ORIGIN   e.g. https://pushkar25410807-alt.github.io                              */
export default {
  async fetch(req, env) {
    const origin = env.ALLOWED_ORIGIN || "*";
    const cors = { "access-control-allow-origin": origin, "access-control-allow-methods": "POST, OPTIONS", "access-control-allow-headers": "content-type, x-app-token" };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    const url = new URL(req.url);
    if (req.method !== "POST" || url.pathname !== "/v1/messages") return new Response("Not found", { status: 404, headers: cors });
    if (env.APP_TOKEN && req.headers.get("x-app-token") !== env.APP_TOKEN) return new Response(JSON.stringify({ error: { message: "Wrong app token" } }), { status: 401, headers: { ...cors, "content-type": "application/json" } });
    const body = await req.text();
    if (body.length > 25_000_000) return new Response("Too large", { status: 413, headers: cors });
    const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", body,
      headers: { "content-type": "application/json", "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" } });
    return new Response(r.body, { status: r.status, headers: { ...cors, "content-type": "application/json" } });
  }
};
