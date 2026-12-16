# Abhinav Chaudhary — Portfolio

A full-stack portfolio using React, Vite, Tailwind CSS v4, Express, MongoDB Atlas and Nodemailer.

## Requirements

- Node.js 22.12+ (Node.js 22 LTS or newer recommended)
- npm
- MongoDB Atlas account and database user
- Gmail account with Google 2-Step Verification and a Google App Password

## Install

Run these commands from the project root:

```bash
npm install
npm install --prefix client
npm install --prefix server
```

Create `server/.env` by copying `server/.env.example`, then fill in your own values:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_atlas_connection_string
EMAIL_USER=your_gmail@gmail.com
EMAIL_APP_PASSWORD=your_16_character_google_app_password
CONTACT_RECEIVER_EMAIL=your_notification_email@gmail.com
CLIENT_URL=http://localhost:5173
```

Use a Google App Password, not your normal Gmail password. Never put secrets in `client/.env` or commit `server/.env`.

## Run

Start both apps from the project root:

```bash
npm run dev
```

- Frontend: http://localhost:5173
- API health check: http://localhost:5000/api/health
- Contact endpoint: `POST http://localhost:5000/api/contact`

## Contact API

Send JSON with these four string fields:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "subject": "Project enquiry",
  "message": "I would like to discuss a project with you."
}
```

The API validates the input on the server, saves the contact in MongoDB, then sends a Gmail notification. If the email service is unavailable or its credentials are not configured, the message remains saved in MongoDB and the API responds with a success message explaining that the notification could not be sent. The `emailNotificationSent` field in the Contact document records the notification status.

Security measures include Helmet headers, JSON body size limits, CORS restricted to `CLIENT_URL`, server-side validation, a general API rate limit, and a stricter contact-form limit of 5 submissions per 15 minutes per IP.

## Test the API

After starting the server, open the health check URL in a browser. To submit a test message from PowerShell:

```powershell
$body = @{
  name = "Jane Doe"
  email = "jane@example.com"
  subject = "Portfolio test"
  message = "This is a test message from the contact form."
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/contact" -Method Post -ContentType "application/json" -Body $body
```

Check the MongoDB Atlas collection named `contacts` and the configured receiver inbox. Do not use a real visitor's data for testing.

## Project structure

- `client/` — React + Vite portfolio frontend
- `server/config/` — database connection
- `server/models/` — Mongoose models
- `server/controllers/` — request handlers
- `server/routes/` — API routes
- `server/utils/` — email notification helper

## Checks and build

```bash
npm run check
npm run build
```

Replace temporary profile, project, experience, education and contact details before publishing. The sample project links are placeholders.
