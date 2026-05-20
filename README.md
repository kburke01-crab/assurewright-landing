# Assurewright Landing Page

Assurewright is an AI assurance workspace for SOC 1 and SOC 2 audit review, evidence analysis, and audit-ready report drafting.

## View the Page

Open this file directly in a browser:

```text
/Users/kevinburke/Documents/New project/public/index.html
```

If local network access is allowed, you can also run:

```bash
node server.js
```

Then open:

```text
http://localhost:4173/
```

## Waitlist

Production waitlist submissions are designed to flow:

```text
Landing page -> /api/waitlist -> Google Apps Script -> Assurewright Waitlist Google Sheet
```

Google Sheet:

```text
https://docs.google.com/spreadsheets/d/1lGnVWMQL9PP2rkTpxr2fQAIGbzSVdW_xIL1tfqpbsZw
```

To connect the live form:

1. Open the Google Sheet.
2. Go to Extensions -> Apps Script.
3. Paste the contents of `google-apps-script.js`.
4. Deploy as a Web App.
5. Set access to "Anyone".
6. Copy the Web App URL.
7. Add it to Vercel as the `GOOGLE_SCRIPT_URL` environment variable.

When opened directly as a file, the form stores preview signups in the browser so the page is still usable without a server.
