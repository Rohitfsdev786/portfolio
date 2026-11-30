# Rohit Kumar — Portfolio (React + Vite + Express)

## Local development
```bash
npm install
cp .env.example .env
# Fill SMTP_USER, SMTP_PASS and CONTACT_TO in .env
npm run dev
```
Frontend: http://localhost:5173 · API: http://localhost:5000

## Deploy on Vercel (frontend + API in one project)
This version keeps the React/Vite frontend and deploys the existing Express API as a Vercel Function at `/api/*`.

1. Import/push this project to the Git repository connected to your Vercel project. Keep the Vercel project Root Directory set to the folder containing this `package.json`.
2. Vercel Build Settings:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
3. In Project → Settings → Environment Variables, add these for **Production** (and Preview too if needed):
   - `SMTP_HOST` = `smtp.gmail.com`
   - `SMTP_PORT` = `465`
   - `SMTP_USER` = your Gmail address
   - `SMTP_PASS` = your Google 16-character App Password
   - `CONTACT_TO` = inbox where you want to receive messages (can be the same Gmail)
4. Redeploy the latest commit after adding the variables.
5. Test `https://YOUR-DOMAIN/api/health` (should return JSON with `ok: true`) and submit the contact form.

Notes:
- Gmail App Password requires Google 2-Step Verification. Do not use your normal Gmail password.
- Vercel serverless instances have temporary `/tmp` storage. Message-file backup is temporary; email delivery is the durable inbox copy.
- `server/index.js` remains the local Express server entry point; `api/[...path].js` is the Vercel Function entry point.
