# Optional: private Claude proxy

You don't need this. The simplest setup is to paste your own Anthropic API key into **Tools → Settings** in the app; it is stored only on your phone.

Use this proxy only if you'd rather keep the key off the phone:

1. Create a free Cloudflare account, then **Workers & Pages → Create → Worker**. Paste `claude-proxy.js` and deploy.
2. Under the Worker's **Settings → Variables and secrets**, add:
   - secret `ANTHROPIC_API_KEY`: your key from console.anthropic.com
   - secret `APP_TOKEN`: any long random phrase (optional but recommended)
   - variable `ALLOWED_ORIGIN`: `https://pushkar25410807-alt.github.io`
3. In the app: **Tools → Settings → Claude → Private proxy**. Enter the Worker address (for example `https://gll-proxy.yourname.workers.dev`) and the app token.
