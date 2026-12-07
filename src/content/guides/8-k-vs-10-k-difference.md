---
title: "8-K vs 10-K: what is the difference between the two forms?"
description: "Form 8-K vs Form 10-K: an 8-K reports a significant event within four business days; a 10-K is the annual report, per SEC staff pages checked 2026-12-07."
h1: "What is the difference between an 8-K and a 10-K?"
question: "What is the difference between an 8-K and a 10-K?"
answer: "Form 8-K is the SEC current report that a public company files to disclose a significant event between periodic reports, and Form 10-K is the annual report on a company's fiscal year. The SEC staff page on Form 8-K, last updated 2026-10-21 and read on 2026-12-07, refers to a four-business-day filing window."
data_asof: "2026-12-07"
published: "2026-12-07"
updated: "2026-12-07"
order: 100
sources:
  - title: "SEC Division of Corporation Finance, Form 8-K interpretations (last updated 2026-10-21, read 2026-12-07)"
    url: "https://www.sec.gov/divisions/corpfin/guidance/8-kinterp.htm"
  - title: "SEC Division of Corporation Finance, Exchange Act forms interpretations (last updated 2026-10-21, read 2026-12-07)"
    url: "https://www.sec.gov/divisions/corpfin/guidance/exchangeactforms-interps.htm"
faq:
  - q: "Is a Form 8-K filed every year?"
    a: "There is no fixed yearly count for Form 8-K on the SEC staff page read on 2026-12-07, because the form covers significant events between periodic reports. Whether a company files one depends on whether a listed event occurs."
  - q: "Does a Form 10-K cover a single quarter?"
    a: "No. The SEC staff page on Exchange Act forms says Form 10-Q applies to the entire quarter, while Form 10-K is the annual report on the fiscal year."
  - q: "Which 8-K section covers results of operations?"
    a: "Section 2 of the SEC Form 8-K interpretations page covers financial events, including results of operations; Item 2.02 is the earnings item in that group."
related: ["/guides/how-to-read-an-8-k/", "/guides/how-to-read-a-10-k/", "/guides/10-k-vs-10-q/"]
---

## Key numbers

- **Form 8-K timing:** The SEC Division of Corporation Finance's Form 8-K interpretations page, last updated 2026-10-21, refers to a four-business-day window for filing ([SEC Division of Corporation Finance](https://www.sec.gov/divisions/corpfin/guidance/8-kinterp.htm), read 2026-12-07).
- **Form 8-K sections:** The same page groups Items 1.01 through 9.01 into nine sections, from material agreements in Section 1 to financial statements and exhibits in Section 9.
- **Form 10-K:** The SEC Exchange Act forms interpretations page, last updated 2026-10-21, refers to the \"annual report on Form 10-K\" and to specific fiscal years ([SEC Division of Corporation Finance](https://www.sec.gov/divisions/corpfin/guidance/exchangeactforms-interps.htm), read 2026-12-07).
- **Items 4.01 and 4.02:** The Form 8-K page says these events \"must be reported on Form 8-K\" and cannot be disclosed in a periodic report instead, as of 2026-10-21.
- **NVIDIA CORP filings:** The SITE DATA EDGAR snapshot dated 2026-12-06 counts three Form 8-K filings for NVIDIA in its 45-day form count.

<figure class="nw-chart"><img src="/images/guides/8-k-vs-10-k-difference.svg" width="720" height="420" alt="Form 8-K items by section (count)" loading="lazy" decoding="async" style="width:100%;max-width:720px;height:auto"><figcaption>Source: SEC Division of Corporation Finance, Form 8-K interpretations, 2026-10-21</figcaption></figure>

## What is a Form 8-K?

Form 8-K is the current report that a public company files with the SEC to disclose a significant event between its periodic reports. The SEC's Form 8-K interpretations page describes the form in the same terms, and each reportable event carries an item number that tells the reader what kind of event it is.

The page groups the items into sections. Section 2 covers financial events such as results of operations, Section 5 covers governance events such as changes in control and director or officer changes, and Section 9 covers financial statements and exhibits under Item 9.01. Reading the item number first is the fastest way to see which type of event the company reported. The [Item 2.02 earnings 8-K guide](/guides/earnings-8-k-item-2-02/) explains one of these items in detail.

## What is a Form 10-K?

Form 10-K is the annual report that a public company files with the SEC for its fiscal year. The SEC's Exchange Act forms interpretations page refers to the \"annual report on Form 10-K\" and to specific fiscal years, but it does not spell out the full scope of the report, so this guide does not list its parts.

One interpretation on that page covers Part III information, which may be incorporated from a proxy statement filed \"within 120 days after the end of the issuer's fiscal year.\" For how the report is laid out and read, see the [how to read a 10-K guide](/guides/how-to-read-a-10-k/).

<figure class="nw-chart"><img src="/images/guides/8-k-vs-10-k-difference-2.svg" width="720" height="420" alt="NVIDIA CORP filings by form, 45-day count (filings)" loading="lazy" decoding="async" style="width:100%;max-width:720px;height:auto"><figcaption>Source: SITE DATA EDGAR snapshot (companies.json), U.S. SEC EDGAR submissions API, 2026-12-06</figcaption></figure>

## How do the two forms differ?

Form 8-K reports a listed event when it happens, while Form 10-K reports on the whole fiscal year once a year, so the two forms differ in trigger, timing and scope. Both are filed with the SEC by public companies, and the form type shown in a company's EDGAR filing list tells a reader which one it is.

| Feature | Form 8-K | Form 10-K |
| --- | --- | --- |
| What it reports | Significant events, by item | Annual report on the fiscal year |
| How often | When an event occurs | Once per fiscal year |
| Filing window | Four business days, per SEC page | Not stated on pages read |

The 8-K window comes from the SEC page last updated 2026-10-21. The 10-K window is not confirmed on the pages read for this guide, so no day count is given here. The [10-K and 10-Q filing deadlines guide](/guides/10-q-10-k-filing-deadlines/) covers that question separately.

Length and structure also differ. An 8-K is organized by item number, so one filing can carry several items, as the NVIDIA filings below show with two items each.

## Can a 10-K replace an 8-K?

No, not for every event. The SEC page says that all Item 4.01 and Item 4.02 events \"must be reported on Form 8-K,\" so a periodic report cannot be used in their place. These two items cover a change in certifying accountant and non-reliance on previously issued financial statements.

For other triggering events, the same page says the disclosure can sometimes be made in a periodic report filed within four business days. A reader who finds an event in an annual or quarterly report should therefore check whether an 8-K item also applies to that event.

## Which 8-K items fall in each section?

The SEC page groups Items 1.01 through 5.07 into five sections with 5, 6, 3, 2 and 7 items. Sections 6 through 9 cover asset-backed securities, Regulation FD (Item 7.01), other events (Item 8.01) and exhibits (Item 9.01), and they are not counted in the table below. Because the count is by item number, a single 8-K can fall under several items.

| Section | Items (count) |
| --- | --- |
| Section 1 (1.01 to 1.05) | 5 |
| Section 2 (2.01 to 2.06) | 6 |
| Section 3 (3.01 to 3.03) | 3 |
| Section 4 (4.01 to 4.02) | 2 |
| Section 5 (5.01 to 5.07) | 7 |

Section 1 includes Item 1.05 for cybersecurity incidents, and the page says a company files \"within four business days of its determination that the incident is material.\" Section 5 has the most items of any section in the table.

## How do NVIDIA's filings show the two forms?

NVIDIA CORP (NVDA, Nasdaq) is the first company in the SITE DATA list of 100 large U.S. public companies. In its snapshot dated 2026-12-06, the company's 8-K filings are dated 2026-11-12, 2026-11-17 and 2026-11-23:

- **2026-11-12:** Items 5.02 and 9.01. Item 5.02 covers director and officer changes, and the [Item 5.02 officer departure guide](/guides/8-k-item-5-02-officer-departure/) explains it.
- **2026-11-17:** Items 2.02 and 9.01. Item 2.02 is the results-of-operations item in Section 2 of the SEC page.
- **2026-11-23:** Items 5.02 and 9.01.

The 45-day form count in the same snapshot lists three 8-K filings and no Form 10-K, as the table shows. The count covers only that window, so it does not show the company's full annual filing history.

| Form | Filings (count) |
| --- | --- |
| 8-K | 3 |
| Form 4 | 3 |
| Form 3 | 1 |
| Form 144 | 1 |
| NT 10-Q | 1 |
| 13F-HR | 1 |

## What is not confirmed on this page?

- **10-K deadline in days:** The pages read do not state it, so no day count is given.
- **Full 10-K contents:** The SEC page does not list the parts of the report.
- **Form text:** The Form 8-K and Form 10-K PDFs on sec.gov did not return readable text on 2026-12-07, so the form wording is not quoted.
- **Items 6 to 9:** Their item counts are not included in the section chart.

## How can you check the official text?

1. Open the SEC Form 8-K interpretations page and confirm the last-updated date of 2026-10-21.
2. Open the SEC Exchange Act forms interpretations page to check the 10-K references.
3. Search EDGAR for a company's own filings and open each 8-K to read its item numbers.

The SEC staff pages and the company's EDGAR filings hold the official text. This page explains two SEC forms and is not advice on any security.