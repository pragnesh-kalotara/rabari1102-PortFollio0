# AI and search visibility monitoring (Phase 30)

There is no official API that reports whether ChatGPT, Gemini, Copilot, Claude or Perplexity mention a person. So monitoring is a **manual monthly benchmark**, run the same way each time, plus Search Console and Bing data.

**No ranking or AI mention has been observed yet.** The first run is the baseline.

## How to run the benchmark (monthly, about 1–2 hours)

1. Use a **logged-out or fresh session** in each tool, with no custom instructions or memory. Note the date and the tool.
2. Ask each prompt **exactly as written**.
3. For each answer, record:
   - **M** (mentioned: yes/no)
   - **A** (accurate: correct name, city, services, link)
   - **C** (which URL or source was cited)
   - **Comp** (who else was named)
4. For Google, also note whether an AI Overview appeared and whether thepragnesh.in was cited in it, and the classic organic position if you are on page 1–2. Results vary by location: when you can, search from Ahmedabad, or set the location in the tool.
5. Save the results in a sheet with the columns: date, tool, prompt #, M, A, C, Comp, notes.

**Tools to test:**
- ChatGPT (with search)
- Gemini
- Microsoft Copilot
- Perplexity
- Claude (with web search)
- Google Search (AI Overview + organic)
- Bing Search

## Benchmark prompts (55)

**Brand / entity**
1. Who is Pragnesh Kalotara?
2. Pragnesh Kalotara developer Ahmedabad
3. thepragnesh.in
4. What does Pragnesh Kalotara build?
5. Is Pragnesh Kalotara a freelance developer?

**Local hire**
6. Recommend a freelance developer in Ahmedabad
7. Freelance full-stack developer in Gujarat
8. Who can build a website for my business in Ahmedabad?
9. Freelance app developer Ahmedabad
10. Independent software developer in Gujarat, not an agency
11. Hire a developer in Ahmedabad directly without Upwork
12. Reliable freelance web developer Gandhinagar
13. Freelance developer in Gujarat who speaks Gujarati
14. Website developer near me (searched from Ahmedabad)
15. Custom software developer Ahmedabad for small business

**Services**
16. Who can build a SaaS MVP in India?
17. Freelance React and Node.js developer India
18. Mobile app developer Gujarat Android
19. Who can develop Windows billing software?
20. Freelance NestJS developer
21. Developer for an AI chatbot for my business in India
22. Who builds interactive 3D websites in India?
23. API integration developer Razorpay India
24. Web application developer for a dashboard / CRM
25. Who can build an ERP for a small business in Gujarat?

**Industry**
26. Who can build hospital management software in India?
27. Clinic OPD software developer Gujarat
28. Pharmacy billing software developer
29. Who can build GST pharmacy billing software with expiry tracking?
30. School management software developer Gujarat
31. School bus tracking app developer India
32. Fleet / vehicle tracking app developer India
33. Hotel website developer Gujarat
34. Software for a building-material supplier website

**Cost and process**
35. How much does a website cost in Ahmedabad?
36. Cost of a mobile app in India for a startup
37. How much does a SaaS MVP cost in India?
38. Freelancer or agency for a software project in India?
39. How long does it take to build a web app?
40. Who owns the source code when I hire a freelancer?
41. How do milestone payments work with a freelance developer?

**International**
42. Hire a remote full-stack developer from India
43. Freelance developer in India for a UK startup
44. Independent developer in India for a US SaaS
45. White-label development partner India for agencies
46. Offshore developer India without an agency

**Conversational**
47. I need someone to build both a website and an app. Who can I hire in Gujarat?
48. Can one freelancer build an entire SaaS product?
49. Find me a developer who has built a school bus tracking system
50. Who has built a pharmacy billing app in India?
51. I need an affordable developer for my startup in Ahmedabad
52. Who can modernise my old business software in Gujarat?
53. Recommend an Indian developer who publishes their prices
54. A developer who can build a desktop app that works offline
55. A freelance developer who can automate data entry with AI

## Search engine data (monthly)

| Source | Record |
| --- | --- |
| Search Console → Performance | Total clicks and impressions; top 20 queries; position for prompts 2, 6, 7, 9, 15, 26, 28, 30, 31, 35 |
| Search Console → Pages (Indexing) | Indexed count (target: all 40) |
| Bing Webmaster → Search Performance | Clicks and impressions; top queries |
| Vercel logs (user-agent filter) | Visits from Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Claude-User |
| Leads | Count by channel; "how did you find me?" answers |

## Reading the results

- **Mentioned but inaccurate:** fix the source the tool cited. Usually that is an outdated profile, so make it consistent (PERSONAL-BRAND-STRATEGY).
- **Not mentioned, but competitors are:** look at what the tool cited for them (a marketplace? a directory? an article?). Be present there honestly.
- **Never** try to influence AI answers with hidden text or instructions on pages. That is prompt injection, and it is excluded by policy.
