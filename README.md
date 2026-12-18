This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Location redirects

Location detection is disabled by default, so `/` remains the global version of
the site. For the static export, enable the browser geolocation redirect with:

```env
NEXT_PUBLIC_LOCATION_REDIRECT_ENABLED=true
```

Static hosting cannot read the deployment's city header. If the visitor denies
geolocation or the browser cannot determine a supported city, `/` stays on the
global page.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Static CloudPanel deployment

The website uses Next.js static export. Run `npm run build` and deploy the generated `out/`
directory to CloudPanel. Set these variables for the build:

```env
CMS_API_URL=http://localhost:8000
CMS_API_KEY=your-server-only-cms-api-key
NEXT_PUBLIC_CMS_API_URL=http://localhost:8000
NEXT_PUBLIC_CMS_MEDIA_URL=http://localhost:8000
NEXT_PUBLIC_CHATBOT_API_URL=http://localhost:8001
NEXT_PUBLIC_CHAT_REALTIME_URL=http://localhost:8002
```

For a production static build, replace `NEXT_PUBLIC_CMS_API_URL` (and the other public API URLs)
with their public HTTPS endpoints; these values are baked into the exported files. A missing CMS
URL or a localhost URL on a deployed site fails explicitly instead of making a broken browser
request. Keep
`NEXT_PUBLIC_CMS_MEDIA_URL` set to a public HTTPS URL that can serve CMS uploads. It defaults to
`NEXT_PUBLIC_CMS_API_URL` when both services share a host. Keep `CMS_API_KEY` server-only; never
prefix it with `NEXT_PUBLIC_`. The website fetches page content from the CMS during the build.
Relative CMS image paths and local/internal CMS URLs are rewritten to the public media URL. CMS
content changes appear on the website after rebuilding and redeploying `out/`; static hosting does
not support the previous on-demand revalidation endpoint.

Set `WEBSITE_ORIGIN` in both the CMS and chatbot environments to the canonical website origin, such
as `https://www.urbancruise.in`. For the CMS, set `WEBSITE_ORIGINS` to a comma-separated list of
every browser origin that should access its public API, for example
`https://www.urbancruise.in,https://sandbox.urbancruise.in`. The chatbot realtime service must also
include each origin in `CHATBOT_REALTIME_ALLOWED_ORIGINS`. The CMS and chatbot APIs are called
directly by the browser, so their CORS configuration must allow the website origin.

The public offer popup endpoint returns 404 when the requested city or a published offer is absent.
Apply the CMS migration `20261203_seed_global_city.sql` to add the active Global city and publish a
Global offer in the CMS to provide a fallback for cities without a specific offer.

Deploy the complete `out/` directory, including generated `.txt` files and `__next.*` directories.
The App Router uses these static payloads for client-side navigation; do not deploy HTML files only.
If requests for `__next.*.txt` still return 404 after deploying the complete export, the static host
must map those flat App Router payload URLs to their matching nested `__next.*` files. If CloudPanel
cannot do that, deploy the website with a Next.js server instead of static export.
Static export cannot run Next.js request middleware. Configure any required
legacy redirects, server-side location redirects, and response security headers
in CloudPanel/Nginx.
To show the exported custom not-found page for unknown URLs, add this inside the
site's Nginx config in CloudPanel. Update the existing `location /` block (do
not add a duplicate) so missing paths return 404 instead of falling back to
`/index.html`:

```nginx
location / {
    try_files $uri $uri/ =404;
}

error_page 404 /404.html;
location = /404.html {
    internal;
}
```

## Chatbot real-time connection

The site-wide chat launcher offers both 24×7 chat and live video chat, using the chatbot API
directly. Video calls require the chatbot database migrations and the shared realtime service. If
the realtime service is unavailable, the widget continues checking for agent replies through the
REST API. Video-call invitation links use `/video-call/invite/?token=...` so the invitation page
can be included in the static export. Opt-in recordings are created locally in the requesting
browser; after recording stops, a download link remains available in the call.
Set the chatbot's server-only `APP_BASE_URL` to the website origin so invite links
created from the chatbot dashboard point to the static website.
The 24×7 chat restores conversation history per city, supports city-aware FAQ search and consented
travel enquiries, and forwards messages to the agent queue during staffed hours.
Chat sessions and both live and scheduled video calls carry the city selected on the current
website route. The chatbot uses that city for agent routing and city-specific FAQ answers, with
global FAQs as fallback.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
