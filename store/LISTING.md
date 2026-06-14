# Web Store listing — paste-ready fields

**Upload file:** `store\late-payment-window-v0.1.0.zip`
**Screenshot:** `store\store-shot.png` (1280×800)
**Category:** Tools (or Workflow & Planning)
**Language:** English (United States)

## Title

Late Payment Window — 30-Day Mark

## Summary

Missed a payment? Track the 30-day mark when it can be reported to the credit bureaus and get reminded to pay before then. Private, local, no account.

## Description (detailed)
```
A missed payment usually is not reported late immediately — but once it reaches 30
days past due, the lender can report it to the credit bureaus.

Late Payment Window keeps the report-risk date in front of you:

• Add a missed due date (just a card or loan nickname and a date — never an account
  number or login)
• The toolbar badge counts down the days until it could report as 30 days late
• Get notifications 14, 7, 3, and 1 days before the report-risk date — time to pay
  at least the minimum and avoid a late mark on your credit

A payment usually isn't reported late until it's 30 days past the due date. Pay before then.

Private by design: no account, no server, no tracking. Everything you enter stays in
your browser (synced between your own devices by Chrome itself).

Want the full picture? The free guide at https://ababa1326.github.io/latemark/ walks
through the 30-day reporting mark and what to do after a missed due date.
```

## Single-Purpose Justification

Late Payment Window has one purpose: track user-entered missed payment due dates and
remind the user before each payment can reach the 30-day credit-reporting mark.

## Permission Justifications

### storage

Saves the card or loan nicknames and missed due dates the user enters, in
`chrome.storage.sync` so they follow the user across their own signed-in Chrome
instances. No stored data is used for analytics or tracking.

### alarms

Runs a once-daily check to refresh the toolbar countdown badge and decide whether a
reminder notification is due.

### notifications

Shows the heads-up notifications (14, 7, 3, and 1 days before a payment could report
as 30 days late).

## Privacy Disclosures

Late Payment Window does not collect, transmit, sell, or share personal data, browsing
history, website content, or usage data. There is no analytics, telemetry, advertising,
or tracking. All data stays in `chrome.storage.sync`. (Check "none of the above" / no
data collected.)

**Privacy policy URL:** https://github.com/ababa1326/late-payment-window/blob/main/PRIVACY.md

## Distribution
- Visibility: Public
- Regions: all
