---
title: "Form 4 vs Form 5: deadlines and what each SEC form reports"
description: "Form 4 vs Form 5: Form 4 is due by the second business day after a trade; Form 5 is due 45 days after fiscal year end, in 17 CFR 240.16a-3, read 2026-12-21."
h1: "What is the difference between a Form 4 and a Form 5?"
question: "What is the difference between a Form 4 and a Form 5?"
answer: "Form 4 is the report of a change in beneficial ownership for a person subject to Section 16, due before the end of the second business day after the transaction. Form 5 is the Section 16 report due within 45 days after an issuer's fiscal year end, covering items not already reported. Source: 17 CFR 240.16a-3, read 2026-12-21."
data_asof: "2026-12-21"
published: "2026-12-21"
updated: "2026-12-21"
order: 100
sources:
  - title: "SEC, Release 34-46421 page, Ownership Reports and Trading by Officers, Directors and Principal Security Holders (issued 2002-08-27, read 2026-12-21)"
    url: "http://www.sec.gov/rule-release/34-46421"
  - title: "SEC, Rule 144 investor page (dated 2013-01-16, read 2026-12-21)"
    url: "https://www.sec.gov/investor/pubs/rule144.htm"
  - title: "Cornell Legal Information Institute, 17 CFR 240.16a-3 text (read 2026-12-21; copy of the CFR, not eCFR)"
    url: "https://www.law.cornell.edu/cfr/text/17/240.16a-3"
faq:
  - q: "Is Form 5 a replacement for Form 4?"
    a: "No. Form 4 reports changes in beneficial ownership as they occur, and Form 5 carries the year-end items listed in paragraph (f)(1) of 17 CFR 240.16a-3 (read 2026-12-21)."
  - q: "When is a Form 5 due?"
    a: "A Form 5 is due within 45 days after the issuer's fiscal year end, under 17 CFR 240.16a-3(f)(1) (read 2026-12-21)."
  - q: "How long after a trade is a Form 4 due?"
    a: "A Form 4 is due before the end of the second business day after the transaction, under 17 CFR 240.16a-3(g)(1) (read 2026-12-21)."
  - q: "What is the SEC release behind these ownership forms?"
    a: "The SEC release titled Ownership Reports and Trading by Officers, Directors and Principal Security Holders was issued on 2002-08-27 with an effective date of 2002-08-29 (SEC release page, read 2026-12-21)."
  - q: "Is Form 144 the same as Form 4?"
    a: "No. The SEC Rule 144 page, dated 2013-01-16, describes Form 144 as a notice of proposed sale that affiliates file before selling."
related: ["/guides/form-3-vs-form-4-differences/", "/guides/form-144-insider-sale-notice/", "/guides/rule-10b5-1-plans-and-insider-sales/"]
---

## Key numbers

- **Form 4 deadline:** A Form 4 is due before the end of the second business day after a transaction, per 17 CFR 240.16a-3(g)(1) in the [Cornell Legal Information Institute copy of the rule](https://www.law.cornell.edu/cfr/text/17/240.16a-3) (read 2026-12-21).
- **Form 5 deadline:** A Form 5 is due within 45 days after the issuer's fiscal year end, per 17 CFR 240.16a-3(f)(1) in the same copy (read 2026-12-21).
- **Release date:** The SEC release titled "Ownership Reports and Trading by Officers, Directors and Principal Security Holders" was issued 2002-08-27 with an effective date of 2002-08-29, per the [SEC release page](http://www.sec.gov/rule-release/34-46421) (read 2026-12-21).
- **NVIDIA CORP insider rows:** SITE DATA counts 15 Form 4 filings for NVIDIA CORP and no Form 5 count, from the SEC EDGAR submissions API as of 2026-12-20. The latest Form 4 was accepted 2026-12-16, with a period of report of 2026-12-14.

<figure class="nw-chart"><img src="/images/guides/form-4-vs-form-5-differences.svg" width="720" height="420" alt="NVIDIA CORP filings by form type in SITE DATA" loading="lazy" decoding="async" style="width:100%;max-width:720px;height:auto"><figcaption>Source: U.S. Securities and Exchange Commission, EDGAR submissions API, via SITE DATA (companies.json), 2026-12-20</figcaption></figure>

## When is a Form 4 due?

A Form 4 is the report of a change in beneficial ownership for a person subject to Section 16, and it is due before the end of the second business day after the transaction. Paragraph (a) of 17 CFR 240.16a-3 describes it as covering "statements of changes in beneficial ownership," and paragraph (g)(1) sets the deadline. Use the [watchlist](/watchlist/) to see each ticker's Form 4 rows, their filed dates and their periods of report.

## Who files a Form 5?

Under paragraph (f)(1), every person who was subject to Section 16 regarding the issuer at any time during the issuer's fiscal year must file a Form 5. Former insiders who were covered during that year are included unless paragraph (f)(2) applies. The Form 5 is due within 45 days after the issuer's fiscal year end, so its timing follows the company's year rather than each trade.

<figure class="nw-chart"><img src="/images/guides/form-4-vs-form-5-differences-2.svg" width="720" height="420" alt="NVIDIA CORP Form 4 rows by filed date (14 shown)" loading="lazy" decoding="async" style="width:100%;max-width:720px;height:auto"><figcaption>Source: U.S. Securities and Exchange Commission, EDGAR submissions API, via SITE DATA (companies.json), 2026-12-20</figcaption></figure>

## What does Form 5 cover that Form 4 does not?

Paragraph (f)(1) lists the items that go on a Form 5. Beyond the trade-level Form 4 reports, it adds these groups:

- Transactions exempt from Section 16(b) in the fiscal year, other than those that belong on a Form 4 or fall under other exemptions.
- Small acquisitions under 17 CFR 240.16a-6(a).
- Holdings and transactions that should have been reported in the fiscal year but were not.
- For a person's first Form 5, the same kind of missed items from the issuer's last two fiscal years.

## Form 4 and Form 5 side by side

Form 4 and Form 5 differ on trigger, deadline and the rule paragraph that governs them. The table uses the paragraphs cited above. For the initial report a person files, read the [Form 3 vs Form 4 guide](/guides/form-3-vs-form-4-differences/).

| Item | Form 4 | Form 5 |
| --- | --- | --- |
| Trigger | A change in ownership | The issuer's fiscal year |
| Deadline | Before end of 2nd business day | Within 45 days after year end |
| Rule paragraph | 240.16a-3(a), (g)(1) | 240.16a-3(f)(1) |
| Covers | Changes as they are reported | Late, exempt or missed items |

## Is a Form 5 always required?

No. Under paragraph (f)(2), no Form 5 is required if every item due on it was already reported before the Form 5 due date. Under paragraph (g)(5), a filer may report Form 5 items on a Form 4, provided the Form 4 is filed by the Form 5 due date.

## How many Form 4 and Form 5 rows does NVIDIA CORP show?

NVIDIA CORP is rank 1 in the 100-company SITE DATA universe of domestic companies that file Form 10-K, with SIC code 3674, Semiconductors & Related Devices. As of 2026-12-20, SITE DATA counts 15 Form 4 filings and no Form 5 count for the company, from the SEC EDGAR submissions API. The Form 4 rows therefore show the company's documented insider reports in the snapshot.

| Form type | Filings (count) |
| --- | --- |
| Form 4 | 15 |
| Form 144 | 4 |
| 8-K | 4 |
| Form 3 | 1 |
| 10-Q | 1 |
| NT 10-Q | 1 |
| 13F-HR | 1 |

The table below lists the 14 Form 4 rows that appear in the SITE DATA record read for this page. The count of 15 includes one more row that is not shown here.

| Filed date | Period of report | Form 4 rows |
| --- | --- | --- |
| 2026-11-23 | 2026-11-19 | 1 |
| 2026-12-04 | 2026-12-02 | 1 |
| 2026-12-09 | 2026-12-07 | 1 |
| 2026-12-10 | 2026-12-08 | 5 |
| 2026-12-11 | 2026-12-09 | 5 |
| 2026-12-16 | 2026-12-14 | 1 |

Each filed date in the table falls two business days after its period of report, the same gap the Form 4 deadline allows. The snapshot gives dates only, so it does not show what any filing says. Form 144 is a different notice: the SEC Rule 144 page describes it as a notice of proposed sale that affiliates file before selling, so the four Form 144 rows are not Form 4 rows. See the [Form 144 guide](/guides/form-144-insider-sale-notice/).

## How to check this yourself

1. Open the watchlist and add NVDA, the ticker for NVIDIA CORP.
2. Read the Form 4 rows and note each filed date and period of report. In the snapshot, the period of report is the transaction date.
3. Count two business days after the period of report. A filed date on or before that second business day falls inside the window that paragraph (g)(1) sets.
4. For a Form 5, take the fiscal year end in SITE DATA (0131 for NVIDIA CORP) and add 45 days. For the year ending 2027-01-31, the calculated date is 2027-03-17.
5. Check the current text of 17 CFR 240.16a-3 on eCFR before relying on any deadline above.

This page explains SEC rules for information only and is not advice on any security. Check the current rows on the [watchlist](/watchlist/), and see the [SEC release page](http://www.sec.gov/rule-release/34-46421) for the 2002 rule's dates.
