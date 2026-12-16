# SEO plan

Written 16 December 2026 from the research in [voxmind/](voxmind/START_HERE.md). `{Brand}` stands for the new name until a domain is bought.

## Where the site stands

The 13,200 templated `/blog/*` pages, the 8 hand-written posts, the pSEO dataset and its generator scripts are deleted. Three routes remain: `/` (landing), `/app` and the root layout. `public/sitemap.xml` lists the homepage only.

Those pages were one sentence template repeated across roles and situations, which is the pattern Google's scaled content policy targets. Nothing here rebuilds them. Every page below has its own keyword evidence and its own content.

## What the data says

1. English head terms ("ai mock interview", "ai interview practice", "mock interview") are Hard everywhere Ahrefs rated them. The homepage targets them and will take months.
2. Rival brand names and single interview questions are Easy or Medium in the five main English markets. They come first.
3. India is the strongest English market for this product. "tell me about yourself", "hr interview questions", "agentic ai interview questions", "visa interview questions" and "pramp mock interview" are all >1,000 and Easy there.
4. Google retired Interview Warmup around April 2026 and people still search for it (>1,000 Easy in India and the US). Three small rivals have an alternatives page.
5. Japan is the biggest opening overall (ai面接 >10,000 Easy), but the product has to speak Japanese first. It is phase 4.

## Site structure

```
/                                   product, head terms
/ai-mock-interview-from-resume      product feature
/voice-mock-interview               product feature
/english-speaking-practice          second audience, last in the calendar
/pricing  /about                    trust pages, no keyword target
/mock-interview/{role}              role practice pages
/alternatives/{rival}               one per rival brand
/reviews/{rival}                    only where "review" has its own volume
/guides/{topic}                     single-question and how-to guides
/questions/{topic}                  question lists (AI, gen AI, agentic AI)
/visa/{visa-type}                   visa interview practice
/tools/{tool}                       free tools that work without sign-up
```

Each folder gets an index page that links to everything in it. Every guide links to one product page and one tool. Every role, visa and alternatives page links to `/app` with that context preselected where the app supports it.

## What makes each page type worth indexing

Rivals already have thousands of question lists, so a list alone will not rank. The product produces things they cannot copy:

- Guides and question pages carry a weak sample answer, the follow-up question the interviewer would ask about it, and the stronger answer. This is what the app does, shown on the page.
- Role pages show a real marked-up feedback report for that role, taken from the app.
- Alternatives pages state plainly what the rival does better. For Interview Warmup, say that it is retired and what it used to offer. For Parakeet and Final Round AI's copilot, the honest angle is that they answer for you during a live interview while this product is for practice beforehand. Check every claim on the rival's own site on the day of writing and date the page.
- Tools run in the browser with no account. The filler word counter reuses the app's speech recognition.
- Visa pages need a reviewer who has been through the interview, or sourced official guidance. If neither is available, drop them from the calendar.

Every article gets a named author with a short bio, a visible published date and a visible updated date.

## How dates and future publishing work

You want to submit one URL at a time in Search Console, so each page has a fixed go-live date.

- Content lives in one registry, one entry per page, with `publishDate` and `updatedDate` fields (ISO dates).
- A page whose `publishDate` is in the future returns 404, is left out of the folder index, and is left out of `sitemap.xml`. On its date it appears in all three without a deploy. TanStack Start renders on the server, so the check runs per request.
- The visible date, the `datePublished` in the Article schema and the `<lastmod>` in the sitemap all read from the same field, so they cannot disagree.
- No page ever shows a date later than today. Google treats a future date on a live page as a trust problem.
- On the go-live date: open the URL, confirm it returns 200, then use URL Inspection and Request indexing in Search Console. The quota is roughly 10 requests a day, far more than this calendar needs.
- Change `updatedDate` only when the content changes.

## Publishing calendar

Five pages in launch week, then Monday, Wednesday and Friday. If the domain is not live by 21 December, shift every date by the same number of days and keep the order.

| # | Go-live date | URL | Page | Type | Main keywords | Evidence in the data |
|---|---|---|---|---|---|---|
| 1 | Mon 21 Dec 2026 | `/` | Homepage: AI mock interview | Product | ai mock interview, ai interview practice | IN >1,000 Hard, US >1,000 Hard |
| 2 | Tue 22 Dec 2026 | `/ai-mock-interview-from-resume` | Mock interview built from your resume | Product | interview questions from resume ai, mock interview from resume | Autocomplete 11 to 12 hits, 2 rival articles |
| 3 | Wed 23 Dec 2026 | `/voice-mock-interview` | Voice mock interview | Product | ai mock interview voice, mock interview with voice | Autocomplete only, 1 rival glossary page |
| 4 | Thu 24 Dec 2026 | `/alternatives/google-interview-warmup` | Google Interview Warmup alternative | Alternative | google interview warmup, interview warmup | IN >1,000 Easy, US >1,000 Easy |
| 5 | Fri 25 Dec 2026 | `/tools/filler-word-counter` | Free filler word counter | Tool | filler words, how to stop using filler words | US >1,000 Easy, IN >100 Easy |
| 6 | Mon 28 Dec 2026 | `/guides/tell-me-about-yourself` | How to answer "tell me about yourself" | Guide | tell me about yourself, how to answer tell me about yourself | IN >10,000 Easy, US >10,000 Easy |
| 7 | Wed 30 Dec 2026 | `/guides/hr-interview-questions` | HR interview questions and answers | Guide | hr interview questions, hr interview questions and answers | IN >1,000 Easy, US >1,000 Easy |
| 8 | Fri 01 Jan 2027 | `/guides/filler-words` | Filler words: list, examples, meaning | Guide | what are filler words, filler words list, filler words examples | US >1,000 Medium, GB >100 Easy |
| 9 | Mon 04 Jan 2027 | `/guides/how-to-stop-saying-um` | How to stop saying um in interviews | Guide | how to stop saying um, how to stop saying um so much | Autocomplete 23 to 26 hits |
| 10 | Wed 06 Jan 2027 | `/guides/mock-interview-questions` | Mock interview questions with sample answers | Guide | mock interview questions, mock interview questions and answers | US >1,000 Easy, CA >100 Easy |
| 11 | Fri 08 Jan 2027 | `/guides/what-is-a-mock-interview` | What a mock interview is and how to run one | Guide | mock interview meaning, what is a mock interview | IN >1,000 Easy, US >100 Easy |
| 12 | Mon 11 Jan 2027 | `/alternatives/final-round-ai` | Final Round AI alternative | Alternative | final round ai, final round ai free | IN >10,000 Medium, US >1,000 Medium (brand term) |
| 13 | Wed 13 Jan 2027 | `/questions/agentic-ai-interview-questions` | Agentic AI interview questions | Questions | agentic ai interview questions | IN >1,000 Easy |
| 14 | Fri 15 Jan 2027 | `/questions/gen-ai-interview-questions` | Gen AI interview questions | Questions | gen ai interview questions, ai interview questions | IN >1,000 Easy, US >100 Easy |
| 15 | Mon 18 Jan 2027 | `/guides/behavioral-interview-questions` | Behavioral interview questions and answers | Guide | behavioral interview questions, common behavioral interview questions | US >10,000 Medium, CA >1,000 Medium |
| 16 | Wed 20 Jan 2027 | `/guides/star-method` | STAR method interview guide with examples | Guide | star method interview, star method interview questions | US >10,000 Easy (Hard elsewhere) |
| 17 | Fri 22 Jan 2027 | `/tools/star-answer-checker` | Free STAR answer checker | Tool | star method interview answers, how to use the star interview method | Autocomplete 7 to 12 hits |
| 18 | Mon 25 Jan 2027 | `/guides/tell-me-about-yourself-for-freshers` | "Tell me about yourself" for freshers | Guide | tell me about yourself for fresher, sample answer for freshers | IN >1,000 Easy |
| 19 | Wed 27 Jan 2027 | `/guides/hr-interview-questions-for-freshers` | HR interview questions for freshers | Guide | hr interview questions and answers for freshers | IN >1,000 Easy |
| 20 | Fri 29 Jan 2027 | `/visa/us-visa-interview-questions` | US visa interview questions and answers | Visa | visa interview questions, us visa interview questions | IN >1,000 Easy, GB >100 Easy |
| 21 | Mon 01 Feb 2027 | `/visa/b1-b2-visa-interview-questions` | B1/B2 visa interview questions | Visa | b1/b2 visa interview questions, b2 visa interview questions | IN >100 Easy, US >100 Easy |
| 22 | Wed 03 Feb 2027 | `/alternatives/pramp` | Pramp alternative | Alternative | pramp mock interview, pramp alternatives | IN >1,000 Easy, 3 rivals have a page |
| 23 | Fri 05 Feb 2027 | `/reviews/final-round-ai` | Final Round AI review | Review | final round ai review | US >100 Easy |
| 24 | Mon 08 Feb 2027 | `/mock-interview/software-engineer` | Software engineer mock interview | Role | software engineer interview questions, software engineer interview prep | IN >100 Easy, US >100 Easy |
| 25 | Wed 10 Feb 2027 | `/guides/why-should-we-hire-you` | How to answer "why should we hire you" | Guide | why should we hire you | 5 rivals target it, no volume in the data |
| 26 | Fri 12 Feb 2027 | `/mock-interview/freshers` | Mock interview for freshers | Role | mock interview for freshers online free | Autocomplete only |
| 27 | Mon 15 Feb 2027 | `/mock-interview/java-developer` | Java developer mock interview | Role | ai mock interview for java developer, java interview questions | Autocomplete 4 hits, 4 rivals on java questions |
| 28 | Wed 17 Feb 2027 | `/mock-interview/data-analyst` | Data analyst mock interview | Role | data analyst interview questions, data analyst interview preparation | 2 rivals, no volume in the data |
| 29 | Fri 19 Feb 2027 | `/guides/amazon-behavioral-interview-questions` | Amazon behavioral interview questions | Guide | amazon behavioral interview questions | IN >100 Easy, US >100 Easy |
| 30 | Mon 22 Feb 2027 | `/alternatives/parakeet-ai` | Parakeet AI alternative for practice | Alternative | parakeet ai interview | IN >1,000 Easy |
| 31 | Wed 24 Feb 2027 | `/tools/interview-question-generator` | Interview question generator from a resume | Tool | interview questions from resume, ai interview questions generator | Autocomplete 11 to 12 hits, 2 rivals |
| 32 | Fri 26 Feb 2027 | `/guides/how-to-prepare-for-an-ai-interview` | How to prepare for an AI interview | Guide | how to prepare for ai interview, ai video interview tips | Autocomplete 22 to 25 hits |
| 33 | Mon 01 Mar 2027 | `/visa/h1b-visa-interview-questions` | H-1B visa interview questions | Visa | h1b visa interview questions, h4 visa interview questions | IN >100 Easy |
| 34 | Wed 03 Mar 2027 | `/mock-interview/system-design` | System design mock interview | Role | system design mock interview | US >100 Easy |
| 35 | Fri 05 Mar 2027 | `/guides/why-do-you-want-to-work-here` | How to answer "why do you want to work here" | Guide | why do you want to work here | 3 rivals target it, no volume in the data |
| 36 | Mon 08 Mar 2027 | `/guides/questions-to-ask-the-interviewer` | Questions to ask the interviewer | Guide | questions to ask the interviewer, questions to ask at the end of an interview | 3 rivals target it, no volume in the data |
| 37 | Wed 10 Mar 2027 | `/alternatives/yoodli` | Yoodli alternative for job seekers | Alternative | yoodli alternatives | Rival is moving to sales teams |
| 38 | Fri 12 Mar 2027 | `/alternatives/interviewing-io` | interviewing.io alternative | Alternative | interviewing io alternatives | 3 rivals have a page |
| 39 | Mon 15 Mar 2027 | `/alternatives/big-interview` | Big Interview alternative | Alternative | big interview alternative | 3 rivals have a page |
| 40 | Wed 17 Mar 2027 | `/guides/tcs-hr-interview-questions` | TCS HR interview questions | Guide | tcs hr interview questions | IN >100 Easy |
| 41 | Fri 19 Mar 2027 | `/guides/is-interview-coaching-worth-it` | Is interview coaching worth it? | Guide | is interview coaching worth it, interview coach, job interview coach | Autocomplete 12 hits, CA/AU/US >100 Easy |
| 42 | Mon 22 Mar 2027 | `/mock-interview/product-manager` | Product manager mock interview | Role | ai product manager interview questions | 3 rivals target it |
| 43 | Wed 24 Mar 2027 | `/guides/best-ai-mock-interview-tools` | Best AI mock interview tools in 2027 | Guide | best ai mock interview tools, best ai interview practice tools | Autocomplete 4 hits, 2 rival listicles |
| 44 | Fri 26 Mar 2027 | `/english-speaking-practice` | English speaking practice with AI | Product | english speaking practice, english speaking practice ai app | IN >1,000 Easy, Hard in GB/CA/AU |
Rows 1, 12 and 23 use a brand or head term, so only part of that volume wants what the page offers. "Autocomplete only" rows have no volume figure in the data; check Search Console impressions after four weeks and stop building that page type if they stay near zero.

Before writing any page, look at the live Google top 10 in the target country. The research files do not include it.

## Technical work before the first page ships

1. Buy the domain, set `SITE_URL` and `APP_NAME` in [src/config/brand.ts](src/config/brand.ts), and 301 `voxmind.space/` to the new homepage. Let the old `/blog/*` URLs return 410.
2. Build the content registry, the date check and a sitemap route generated from the registry. Update `robots.txt` to the new sitemap URL.
3. Per-page `<title>`, meta description, canonical and Open Graph image from the registry. Title formulas from the teardown: `Free AI Mock Interview Practice | {Brand}` for landing pages, `STAR Method Interview Guide: Examples and Template` for guides.
4. Schema: Organization and WebSite on the homepage, SoftwareApplication on product pages, Article and BreadcrumbList on guides. Google retired FAQ rich results in May 2026, so add FAQ markup only where a visible FAQ exists and expect no rich result from it.
5. Confirm guide pages are server-rendered HTML with the text in the first response, and that the 13 MB speech model loads only on `/app` and the tools.
6. Verify the new domain in Search Console and Bing Webmaster Tools. Bing matters here because Copilot and ChatGPT search draw on its index.
7. Allow GPTBot, ClaudeBot and PerplexityBot in `robots.txt`, and open each guide with a two or three sentence direct answer that an AI answer can quote.

`npx tsc --noEmit` currently fails on two errors in `useGroqSTT.ts` and `useWhisperSTT.ts` (`stream` is not a known VAD option). They are unrelated to SEO, and `vite build` passes.

## Phases

| Phase | Dates | Work |
|---|---|---|
| 1. Foundation | 16 to 25 Dec 2026 | Domain, registry and date logic, sitemap, schema, the five launch pages |
| 2. Easy English pages | 28 Dec 2026 to 5 Feb 2027 | Rows 6 to 23: single-question guides, India pages, first alternatives |
| 3. Roles, tools, comparisons | 8 Feb to 26 Mar 2027 | Rows 24 to 44, plus outreach for links to the free tools |
| 4. First language | From April 2027 | Japanese only after the app handles spoken Japanese. `/ja/` folder, hreflang, 3 to 5 pages written or edited by a native speaker. Then Korean, then Brazilian Portuguese |

Links: the free tools are the only pages other sites have a reason to link to. Submit them to tool directories, answer filler-word and mock-interview threads on Reddit where autocomplete shows people adding "reddit" to these searches, and ask university career offices in India to list the freshers pages.

## How to judge it

There is no baseline because the domain is new, so the targets are checks.

- By 31 January 2027: every published page is indexed. Any page not indexed three weeks after its request gets rewritten or merged.
- By 31 March 2027: impressions in Search Console for at least half the published pages, with India and the US as the top two countries.
- Each month: sort pages by impressions, find those ranking 8 to 20, and improve them before writing new ones.
- Track sign-ups that start on a guide, tool or alternatives page. A page type that brings traffic and no sessions in the app after two months stops getting new pages.

## Limits

Ahrefs' free tool gives volume bands and a KD word. Easy mostly means the ranking pages have few backlinks. US volumes cover 49 terms from seodata.dev. Rival keywords show what they target, and say nothing about what ranks or earns traffic.
