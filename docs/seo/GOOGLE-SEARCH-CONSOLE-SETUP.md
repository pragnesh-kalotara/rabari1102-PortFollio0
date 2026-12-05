# Google Search Console setup (Phase 24)

**Status: not done.** It needs the owner's Google account and access to DNS or the site. I have no evidence that the property is verified or that any page is indexed.

## 1. Add and verify the property

1. Go to https://search.google.com/search-console, then **Add property**.
2. Choose **Domain** and enter `thepragnesh.in`. This covers http/https and every subdomain.
3. Google shows a `TXT` record (`google-site-verification=…`). Add it at the DNS provider for thepragnesh.in. If DNS is managed in Vercel, the path is Vercel → Domains → thepragnesh.in → DNS Records → Add → TXT, name `@`.
4. Wait for DNS (minutes to a few hours), then click **Verify**.

**No DNS access?** Use a **URL-prefix** property for `https://www.thepragnesh.in/` with the **HTML tag** method. Add the `<meta name="google-site-verification" …>` tag to `index.html` inside `<head>`, outside the `<!--seo-->` block, then deploy and verify. Tell the developer which method was used so the tag is not removed later.

## 2. Submit the sitemap

**Sitemaps** → enter `sitemap.xml` → Submit. Expect **40 discovered URLs**, the same count `npm run build` prints.

## 3. Check key URLs

Run **URL Inspection** on each of:

- `/`
- `/hire/freelance-developer-ahmedabad`
- `/services/saas-development`
- `/solutions/pharmacy-management-software`
- `/work/tripkoz`
- `/pricing`
- `/faq`

For each one:
1. Click **Test live URL** and confirm "URL is available to Google".
2. Check that the rendered HTML contains the page content.
3. Check that the user-declared canonical is the page itself.
4. Click **Request indexing**.

Do this for the most important pages only; there is a daily quota.

## 4. What to look at, and when

| When | Report | Look for |
| --- | --- | --- |
| Week 1 | Pages (Indexing) | "Crawled/Discovered – currently not indexed" is normal at first. Errors such as "Duplicate without user-selected canonical", 404s and redirect issues should not appear. |
| Week 2+ | Performance → Search results | First impressions; which queries match which page |
| Monthly | Performance (filter: query contains "ahmedabad", "gujarat", "freelance", the name) | Trend of impressions, CTR, position. Record these in AI-VISIBILITY-MONITORING. |
| Monthly | Experience → Core Web Vitals | Field data, once there is enough traffic |
| Monthly | Enhancements → Breadcrumbs | Errors (FAQ will not show as a rich result; see STRUCTURED-DATA-REPORT) |
| Monthly | Links | New external links |

## 5. Settings

- **Users:** add the developer as a restricted user if needed. Do not share the owner account.
- **Associations:** link Google Analytics 4 if GA4 is installed later.
