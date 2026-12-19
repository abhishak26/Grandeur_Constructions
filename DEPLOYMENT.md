# Grandeur Constructions

The public site and the office desk run as one application with a Postgres database.

## First sign-in

Open **Office desk** from the footer. The first visit creates the only administrator. After that, registration is closed. Passwords are stored as scrypt hashes. Sessions are http-only cookies.

## Content

Services, the address, the tagline and the ten-year record are already in the database. Projects, testimonials, team profiles and articles stay empty until you publish them. Do not treat the architectural photographs on service cards as completed Grandeur projects; project pages are separate.

## Images

Uploads are kept in the database and served from the site. If the deployment provides `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET`, new uploads go to Cloudinary instead.

## Enquiries

Enquiry and consultation forms validate on the server, store a reference, and rate-limit repeats. A consultation request is not a confirmed appointment. Optional HTTPS webhook delivery uses the notification URL in Settings. A notification email can be recorded there, but mail is not sent unless that webhook is connected.

## Analytics and maps

Add a Google Analytics 4 measurement ID in Settings to load the tag. The map uses the embed URL saved with the real Perambur address.

## Publishing

Ship the app with its database migrations. The schema is applied from `migrations/` when the production database is available.

## Hostinger Node.js Web App

Use Hostinger's **Web App** hosting with a Node.js runtime. This project needs a running server and PostgreSQL; uploading only the frontend build to `public_html` will leave the office desk and forms unavailable.

1. Create a production PostgreSQL database (for example, Neon). Copy its connection string, including the provider's TLS parameters. Hostinger's MySQL databases cannot be used with this app.
2. In hPanel, choose **Websites → Create site → Web App**. Select your domain and import the Git repository or upload the project ZIP.
3. Use Node.js 22 or 24 and npm. The Nitro preset can use build command `npm run build` and server entry `.output/server/index.mjs`. If custom entry settings are available, prefer `scripts/hostinger.mjs` to enforce the database check at startup. If a start command is offered, use `npm start`.
4. Add `DATABASE_URL` in the hosting environment variables before deploying. Keep it private. The optional image service uses `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` together. Without these, uploads are stored in PostgreSQL.
5. Deploy. The build and startup apply pending SQL migrations. Back up any existing production database before deploying updates, and review the migration files before applying them.
6. Open the site and use **Office desk** in the footer to create the administrator. The initial setup is open to the first visitor until an administrator exists, so arrange restricted access during setup where possible. Verify a test enquiry and image upload after signing in.

The Hostinger start script requires `DATABASE_URL` and uses the platform's `PORT` when supplied. The default build produces a Node.js server. Vercel builds use the Vercel preset when `VERCEL=1`. The optional `npm run build:hostinger` explicitly selects the Node.js target.
