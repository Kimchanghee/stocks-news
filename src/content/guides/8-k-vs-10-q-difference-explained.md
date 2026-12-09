---
title: "Form 8-K vs Form 10-Q: how the two SEC filings differ"
description: "Form 8-K vs Form 10-Q compared: an 8-K follows specified events, while a 10-Q covers fiscal quarters one to three. Triggers, deadlines and SEC rule dates."
h1: "What is the difference between a Form 8-K and a Form 10-Q?"
question: "What is the difference between a Form 8-K and a Form 10-Q?"
answer: "A Form 8-K is a current report a public company files with the SEC after a specified event, such as a material agreement or officer change. A Form 10-Q is the quarterly report for the first three fiscal quarters. Per SEC rules and staff guidance as of 2026-12-09, the 8-K is event-driven and the 10-Q is periodic."
data_asof: "2026-12-09"
published: "2026-12-09"
updated: "2026-12-09"
order: 100
sources:
  - title: "SEC Division of Corporation Finance, Exchange Act Form 8-K Compliance and Disclosure Interpretations (last updated 2026-10-21, read 2026-12-09)"
    url: "https://www.sec.gov/rules-regulations/staff-guidance/compliance-disclosure-interpretations/exchange-act-form-8-k"
  - title: "U.S. Government Publishing Office, govinfo, 17 CFR 240.13a-11 (2024 edition, read 2026-12-09)"
    url: "https://www.govinfo.gov/content/pkg/CFR-2024-title17-vol4/xml/CFR-2024-title17-vol4-sec240-13a-11.xml"
  - title: "U.S. Government Publishing Office, govinfo, 17 CFR 240.13a-13 (2024 edition, read 2026-12-09)"
    url: "https://www.govinfo.gov/content/pkg/CFR-2024-title17-vol4/xml/CFR-2024-title17-vol4-sec240-13a-13.xml"
faq:
  - q: "Is a Form 10-Q filed for the fourth fiscal quarter?"
    a: "No. Rule 13a-13 under the Securities Exchange Act covers the first three fiscal quarters, and the fourth quarter is covered by the annual report on Form 10-K (2024 CFR edition, read 2026-12-09)."
  - q: "Which Form 8-K item covers director and officer changes?"
    a: "Item 5.02 covers director and officer changes and compensation arrangements, per the SEC staff answers on Form 8-K last updated 2026-10-21."
  - q: "Which Form 8-K item covers entering into a material agreement?"
    a: "Item 1.01 covers entry into a material agreement, per the same SEC staff answers last updated 2026-10-21."
related: ["/guides/8-k-vs-10-k-difference/", "/guides/10-q-10-k-filing-deadlines/", "/guides/how-to-read-an-8-k/"]
---

## Key numbers

- **Triggers:** Each Form 8-K reports under listed Item numbers, such as Item 1.05 for material cybersecurity incidents and Item 5.02 for director and officer changes, per the [SEC Division of Corporation Finance staff answers on Exchange Act Form 8-K](https://www.sec.gov/rules-regulations/staff-guidance/compliance-disclosure-interpretations/exchange-act-form-8-k) (last updated 2026-10-21, read 2026-12-09).
- **Timing:** Several SEC staff answers on Form 8-K apply a four-business-day deadline after the triggering event, per the same page (last updated 2026-10-21).
- **8-K rule:** Rule 13a-11 requires a Form 8-K "within the period specified in that form," per [17 CFR 240.13a-11 on govinfo](https://www.govinfo.gov/content/pkg/CFR-2024-title17-vol4/xml/CFR-2024-title17-vol4-sec240-13a-11.xml) (2024 edition, read 2026-12-09).
- **Quarters covered:** Form 10-Q covers the first three fiscal quarters of each year, per [17 CFR 240.13a-13 on govinfo](https://www.govinfo.gov/content/pkg/CFR-2024-title17-vol4/xml/CFR-2024-title17-vol4-sec240-13a-13.xml) (2024 edition, read 2026-12-09).
- **NVIDIA snapshot:** SITE DATA from the SEC EDGAR submissions API, as of 2026-12-08, lists three Form 8-K filings and one NT 10-Q for NVIDIA CORP in its counts45 field.

<figure class="nw-chart"><img src="/images/guides/8-k-vs-10-q-difference-explained.svg" width="720" height="420" alt="NVIDIA CORP filings by form type (counts45 field)" loading="lazy" decoding="async" style="width:100%;max-width:720px;height:auto"><figcaption>Source: U.S. Securities and Exchange Commission, EDGAR submissions API, via SITE DATA (companies.json), 2026-12-08</figcaption></figure>

## What is a Form 8-K?

A Form 8-K is the current report a registrant files with the SEC when a specified event occurs between its periodic reports. Under Rule 13a-11 of the Securities Exchange Act of 1934, the report is due "within the period specified in that form," and the rule excludes foreign private issuers that file Form 6-K.

Each 8-K carries one or more Item numbers that name the kind of event reported, which is how a reader sorts one 8-K from another. The 8-K is therefore read by item first, not by date alone.

## What is a Form 10-Q?

A Form 10-Q is the quarterly report that Rule 13a-13 of the Securities Exchange Act of 1934 requires. It covers the first three fiscal quarters of each fiscal year. The fourth quarter is not covered, because the annual report on Form 10-K addresses it.

Coverage starts with the first fiscal quarter after the most recent fiscal year whose full financial statements appeared in the registration statement. The rule does not apply to registered investment companies, foreign private issuers or asset-backed issuers, which have their own reporting rules.

<figure class="nw-chart"><img src="/images/guides/8-k-vs-10-q-difference-explained-2.svg" width="720" height="420" alt="Filings" loading="lazy" decoding="async" style="width:100%;max-width:720px;height:auto"><figcaption>Source: Table in this page, 2026-12-09</figcaption></figure>

## How do the two forms differ in timing and scope?

The two forms differ in what triggers them, which periods they cover and how often they are filed.

| Feature | Form 8-K | Form 10-Q |
| --- | --- | --- |
| Trigger | A listed event | Fiscal quarter schedule |
| Periods covered | The event, by Item number | Fiscal quarters 1 to 3 |
| How often | As events occur | Three per fiscal year |
| Deadline | Four business days in several items | Set by General Instruction A.1 |

The 10-Q deadline is not stated in the CFR text, which points to General Instruction A.1 of Form 10-Q. The [10-Q and 10-K filing deadlines guide](/guides/10-q-10-k-filing-deadlines/) covers the day counts, and the form itself on SEC.gov sets the final figure. The count of 10-Qs can be lower in a registrant's first year, because coverage starts after the period in its registration statement.

## Which events trigger a Form 8-K?

The SEC Division of Corporation Finance staff answers group Form 8-K triggers by Item number. As of the page's 2026-10-21 update, the items named include:

- Item 1.01: entry into a material agreement
- Item 1.02: termination of a material agreement
- Item 1.05: material cybersecurity incidents
- Item 2.01: completion of significant acquisitions or dispositions
- Items 2.03 and 2.04: creation or acceleration of financial obligations
- Item 2.05: exit or disposal plans
- Item 2.06: material impairments
- Item 3.02: unregistered sales of equity
- Item 4.01: changes in the accountant
- Item 4.02: non-reliance on prior financial statements
- Item 5.02: director and officer changes and compensation arrangements
- Item 5.07: shareholder vote results

This list is a summary of the staff answers, so the conditions for each item should be checked in the form itself. A [walk-through of reading an 8-K](/guides/how-to-read-an-8-k/) shows where the item numbers appear on a filing.

## How do the 8-K and 10-Q fit with the 10-K?

Taken together, the three forms split a fiscal year. Form 10-Q covers the first three quarters, Form 10-K is the annual report that covers the fourth quarter, and Form 8-K reports listed events whenever an item applies. The [8-K versus 10-K comparison](/guides/8-k-vs-10-k-difference/) covers the annual report side in more detail.

## What does NVIDIA's EDGAR snapshot show for these forms?

The SITE DATA snapshot for NVIDIA CORP (CIK 0001045810, Large accelerated filer, fiscal year end 0131) lists three Form 8-K filings and one NT 10-Q in its counts45 field as of 2026-12-08. The 8-K filings are dated 2026-11-12 (Items 5.02 and 9.01), 2026-11-17 (Items 2.02 and 9.01) and 2026-11-23 (Items 5.02 and 9.01).

The NT 10-Q in the same snapshot was filed on 2026-12-04. The [NT 10-K and NT 10-Q guide](/guides/nt-10-k-late-filing-notice/) explains that form type.

| Form | Filings |
| --- | --- |
| 8-K | 3 |
| NT 10-Q | 1 |
| Form 4 | 3 |
| Form 144 | 2 |
| Form 13F-HR | 1 |
| Form 3 | 1 |

The snapshot records form types and item numbers only. It does not show the text of any filing, so these items describe what the EDGAR index lists, not what each filing says.

## How should you check these rules and filings?

The SEC staff page was last updated 2026-10-21, and the CFR text is the 2024 edition, which may predate later amendments. Check the current eCFR text and the form on SEC.gov before relying on an item number or a deadline.

This page explains SEC filing types for information only. It is not advice on any security, and the official figures on SEC.gov are the reference to check.
