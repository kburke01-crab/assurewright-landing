# Assurewright Launch Checklist

## 1. Google Sheet

Created:

https://docs.google.com/spreadsheets/d/1lGnVWMQL9PP2rkTpxr2fQAIGbzSVdW_xIL1tfqpbsZw

Columns:

```text
Timestamp | Email | Company | Role | Report Type | Source
```

## 2. Connect the Waitlist to Google Sheets

1. Open the Google Sheet above.
2. Click Extensions -> Apps Script.
3. Delete any starter code.
4. Paste the contents of `google-apps-script.js`.
5. Click Save.
6. Click Deploy -> New deployment.
7. Select type: Web app.
8. Description: `Assurewright waitlist endpoint`.
9. Execute as: Me.
10. Who has access: Anyone.
11. Click Deploy.
12. Authorize the app.
13. Copy the Web App URL.

That URL becomes the Vercel environment variable:

```text
GOOGLE_SCRIPT_URL
```

## 3. Deploy to Vercel

This workspace does not currently have `npm`, `npx`, `gh`, or the Vercel CLI available, so the cleanest path is the Vercel dashboard.

1. Create a new GitHub repository named `assurewright-landing`.
2. Upload these project files to that repository:
   - `api/waitlist.js`
   - `public/index.html`
   - `public/styles.css`
   - `public/script.js`
   - `public/assets/audit-ai-hero.png`
   - `package.json`
   - `vercel.json`
   - `google-apps-script.js`
   - `README.md`
3. Go to https://vercel.com/new.
4. Import the `assurewright-landing` GitHub repository.
5. Project name: `assurewright`.
6. Framework preset: Other.
7. Build command: leave blank.
8. Output directory: leave blank.
9. Add environment variable:
   - Name: `GOOGLE_SCRIPT_URL`
   - Value: paste your Apps Script Web App URL.
10. Click Deploy.

Expected live URL:

```text
https://assurewright.vercel.app
```

## 4. Domain

Checked through Vercel on May 20, 2026:

```text
assurewright.com       available, $11.25/year
getassurewright.com    available, $11.25/year
assurewright.ai        available, $160/2 years
tryassurewright.com    available, $11.25/year
```

Recommendation: buy `assurewright.com`.

Purchase link:

https://vercel.com/domains/search?q=assurewright.com
