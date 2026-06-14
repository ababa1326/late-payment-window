// Per-extension configuration. Only this file + manifest.json + icons differ across the family.
(function (root) {
  "use strict";
  root.DEADLINE_CONFIG = {
    brandPre: "Late Payment",
    brandStrong: "Window",

    accent: "#b23b3b",
    accentSoft: "#f4dada",

    namePlaceholder: "Card or loan",
    nameAriaLabel: "Card or loan name",
    dateAriaLabel: "Missed due date",

    dateLabel: "reports by",

    recurrence: "none",
    offsetDays: 30,

    leadDays: [14, 7, 3, 1],
    badgeWarnThreshold: 14,

    notifTitle: "{name}: could report as 30 days late in {days} days",
    notifBody: "Most lenders report a missed payment once it's 30 days past due. Pay at least the minimum before then to avoid a late mark on your credit.",

    emptyText: "Add a missed due date to see how long before it can be reported as 30 days late.",
    footerLine: "A payment usually isn't reported late until it's 30 days past the due date. Pay before then.",
    siteUrl: "https://ababa1326.github.io/latemark/",
    siteLabel: "Full guide → LateMark"
  };
})(typeof self !== "undefined" ? self : this);
