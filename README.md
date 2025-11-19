# Kuantum - Local notification server

This repository contains a simple Node.js server to receive application form submissions from `basvuru.html` and notify you by email and/or SMS.

Steps to run locally:

1. Copy `.env.example` to `.env` and fill the values (important: provide SMTP credentials for email and Twilio credentials for SMS if you want both):

```bash
cp .env.example .env
# then edit .env to add your real credentials
```

2. Install dependencies and start the server:

```bash
npm install
npm start
```

3. Open your site files in the browser (for example `index.html`) and submit the form on `basvuru.html`. The frontend posts to `/api/apply` on the same origin — when testing locally, open the HTML via a small static server or set the backend URL appropriately.

Twilio / SMS setup and testing
--------------------------------

1. Sign up for a Twilio account and get your `TWILIO_SID`, `TWILIO_TOKEN` and a `TWILIO_FROM` phone number (Twilio provides trial numbers).

2. In your project's `.env` set the Twilio vars and the recipient phone (`NOTIFY_PHONE`). Example values (replace with your real ones):

```
TWILIO_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_TOKEN=your_twilio_auth_token
TWILIO_FROM=+1XXXXXXXXXX    # Twilio phone number
NOTIFY_PHONE=+905400015319   # your phone (example)
```

3. Start the server:

```bash
npm install
npm start
```

4. Test SMS delivery using the dedicated test endpoint (recommended before submitting a real form):

Open in your browser or use curl:

```bash
curl http://localhost:3000/api/test-sms
```

If configured correctly, you will receive a test SMS at `NOTIFY_PHONE` and the endpoint will return a JSON with the Twilio message SID.

5. Once test succeeds you can use the `basvuru.html` form; submissions will send an SMS (and/or email) automatically.

Serving HTML + backend on same machine (recommended)
-------------------------------------------------

For the frontend to call `http://localhost:3000/api/apply` reliably, either:

- Serve the HTML files from the same origin (e.g. using a simple static server) OR
- Ensure `basvuru.html` uses `http://localhost:3000` as the API base. The repository's `basvuru.html` already attempts to use `http://localhost:3000` when opened via the `file://` protocol.

Quick static server options (run these from project root):

Using `npx serve` (recommended):
```bash
npx serve . -l 5000
# Then open http://localhost:5000/basvuru.html in your browser
```

Using Python 3 simple server:
```bash
# from project folder
python -m http.server 5000
# then open http://localhost:5000/basvuru.html
```

If you serve the files on a different port/origin, either open the pages from that origin or update the fetch target in `basvuru.html` to point to `http://localhost:3000/api/apply` explicitly.

Notes:
- The server will attempt to send an email if `NOTIFY_EMAIL` and SMTP creds are set.
- The server will attempt to send an SMS if Twilio env vars and `NOTIFY_PHONE` are set.
- Keep credentials secret. Do not commit `.env` to version control.

Environment variables (see `.env.example`):
- `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_FROM`
- `NOTIFY_EMAIL`
- `TWILIO_SID`, `TWILIO_TOKEN`, `TWILIO_FROM`, `NOTIFY_PHONE`
