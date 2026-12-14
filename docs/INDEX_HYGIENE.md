# Index hygiene and GSC cleanup

Last updated: 2026-12-10

Source: Google Search Console Pages export for 2026-09-06 to 2026-12-05.

GitHub Pages cannot return a true 301 or 410. The repository therefore ships:

- Static redirect stubs (`meta refresh` + canonical + `noindex,follow`) for legitimate legacy URLs.
- `_redirects` rules for Netlify and Cloudflare Pages.
- `web.config` rules for IIS / Azure App Service (301 for legacy URLs, 410 for casino spam).
- `docs/cloudflare-410-worker.js` for a real 410 on Cloudflare.

## Legitimate legacy URLs

| Old URL | New URL | Status |
| --- | --- | --- |
| `/industries/fintech/` | `/industries/` | 301 |
| `/industries/consulting-providers/` | `/industries/` | 301 |
| `/industries/dating-apps/` | `/industries/` | 301 |
| `/industries/banks-insurance/` | `/industries/` | 301 |
| `/why-us/` | `/about/` | 301 |
| `/solutions/custom-software-development/` | `/application-development-and-system-integration/` | 301 |
| `/solutions/managed-services/` | `/enterprise-solution-development/` | 301 |
| `/partnerships/` | `/contact/` | 301 |
| `/blog/data-conciliation/` | `/blog/data-reconciliation-guide/` | 301 |
| `/team/javier-morales/` | `/authors/` | 301 |

These URLs had impressions in GSC but returned 404. The redirect stubs preserve any residual link equity and send users to the closest current page.

## Casino / betting spam

These URLs are not Performalytic content. They are **not** redirected to a legitimate page.

- `/discover-the-best-online-casinos-in-the-uk/`
- `/golden-genie-casino-a-closer-look-beyond-the-glitter/`
- `/gates-of-olympus-slot-review-quick-wins-and-mythic/`
- `/nightwin-review-uk-casino-bonuses-payments-mobile-support/`
- `/richard-casino-review-a-closer-look-beyond-the-hype/`
- `/royal-reels-australia-a-closer-look-at-the-online-casino-scene/`
- `/woospin-casino-a-closer-look-beyond-the-glitter/`
- `/exploring-the-landscape-of-online-betting-a-closer-look-at-betzino-uk/`
- `/slot-bunny-online-casino-review-quick-wins-instant/`
- `/unpacking-the-madness-a-closer-look-at-uk-madcasino-com/`
- `/exploring-the-rise-of-golden-crown-casino-a-comprehensive-review/`
- `/exploring-the-dynamic-world-of-online-casinos-a-closer-look-at-rollxo/`
- `/pirots-5-recension-ar-detta-elk-studios-basta-pirataventyr-hittills/`
- `/unlocking-the-potential-of-online-casinos-in-the-uk-a-strategic-guide-for-players/`
- `/exploring-the-intricacies-of-online-casino-platforms-a-closer-look/`
- `/tag/mostbet-online/`

Actions:

1. In Google Search Console, open **Removals** and request removal for each URL (or the narrowest prefix that covers the group).
2. Keep the paths absent from the site so GitHub Pages returns 404. Use `web.config` or the Cloudflare Worker to return 410 where the host supports it.
3. Do not add these paths to `robots.txt`. A disallow can prevent Google from recrawling the 404/410 and can delay removal.
4. After the removals are processed, check **Pages > Not indexed** for any remaining soft-404 or duplicate-canonical reports.

## Search Console actions

1. **Sitemaps:** submit `https://performalytic.com/sitemap.xml` after the new pages deploy.
2. **URL inspection:** request indexing for the 14 new commercial pages, starting with:
   - `/data-engineering-devops/`
   - `/data-management-mdm/`
   - `/ai-consulting/`
   - `/products/data-reconciliation/`
   - `/products/data-quality/`
   - `/products/master-data-management/`
   - `/products/schema-compare/`
3. **Security & Manual actions:** confirm there are no manual actions or security issues from the casino spam period.
4. **Core Web Vitals:** after deploy, check the new pages in the Mobile-Friendly and PageSpeed reports.
5. **Removals:** file the casino URLs above, then re-check after 24-48 hours.

## Verify redirects after deploy

Use `curl -I` (or the browser network panel) to confirm the live status codes:

```bash
curl -I https://performalytic.com/why-us/
curl -I https://performalytic.com/industries/fintech/
curl -I https://performalytic.com/discover-the-best-online-casinos-in-the-uk/
```

On GitHub Pages expect 200 for the redirect stubs and 404 for the spam. On IIS, Netlify, or Cloudflare with the supplied configs expect 301 and 410.
