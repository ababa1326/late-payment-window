# Late Payment Window

A tiny, private Chrome extension (Manifest V3) that tracks the **30-day report-risk date**
for a missed card or loan payment and reminds you before it can be reported late — so you
can pay at least the minimum before a late mark reaches your credit.

- Add a card or loan nickname + its missed due date
- Toolbar badge counts down to the 30-day reporting mark
- Notifications at 14, 7, 3, and 1 days out
- 100% local — `chrome.storage.sync`, no account, no server, no tracking

Part of the money-deadline tools family. Full guide: https://ababa1326.github.io/latemark/

## Files

| File | Role |
|------|------|
| `manifest.json` | MV3 manifest |
| `config.js` | Per-extension copy/theme/lead-times (the only file that differs across the family) |
| `shared.js` | Date helpers (`parseISODate`, `targetDate`, `daysUntil`, `formatDate`) |
| `sw.js` | Service worker: badge countdown + daily reminder check |
| `popup.js` / `popup.html` | The add/list UI |

## Privacy

See [PRIVACY.md](PRIVACY.md). No data leaves your browser.
