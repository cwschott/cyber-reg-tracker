# Global Cyber Regulation Tracker

**Live site:** https://cyber-reg-tracker.netlify.app

A side-by-side comparison of national cybersecurity rules in five countries: the United States, Germany, the United Kingdom, China and India.

Most comparisons say "yes" or "no". This one tracks each rule by legislative stage (none, proposed, enacted, in force) and flags changes that are announced or passed but not yet in force.

![Comparison table of cybersecurity rules by country](docs/screenshot.png)

## What it covers

| Topic | What is recorded |
| --- | --- |
| Breach notification | Law, reporting deadline, regulator |
| Ransomware payments | Any payment ban, who it applies to |
| Data localization | None, sectoral or broad |
| National cyber agency | Name and year established |
| Budapest Convention | Party or not, year ratified |

Select a country to see the details, pending changes and source links. The buttons above the table filter by region.

## Sources and method

- Every entry has at least one source link, mostly laws, regulators and government pages. Two links are copies of official documents hosted on other sites.
- Each country shows the date its entries were last checked.
- An amber flag marks a pending change, such as a bill awaiting Royal Assent.

This is a student project for information only. It is not legal advice.

## Run it locally

Requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/cwschott/cyber-reg-tracker.git
cd cyber-reg-tracker
npm install
npm run dev
```

## Update the data

All content is in [`src/data/tracker-data.json`](src/data/tracker-data.json). The `schema` block at the top describes each field. To add a country, copy an existing entry, fill in its fields and sources, and set `lastVerified`.

## Built with

React and Vite, with inline styles. The site is static, with no backend.
