# Rohit Kumar — Portfolio (React + Vite + Express)

Light (white) theme portfolio with a real backend:
- Working contact form (validation, spam protection, rate limit, saved to file + emailed to you)
- Live GitHub activity heatmap
- Resume download button (appears when `public/resume.pdf` exists)
- Security headers (helmet) and a health check at /api/health

## Run locally
    npm install
    cp .env.example .env     # then fill SMTP_* values (see comments inside)
    npm run dev              # site: http://localhost:5173  API: http://localhost:5000

## Before going live (checklist)
1. `public/photo.jpg` – add your photo
2. `public/resume.pdf` – add your resume
3. `.env` – SMTP_USER / SMTP_PASS (Gmail App Password) so contact messages reach your inbox
4. `src/data.js` – check email, projects, links
5. `npm run build && npm start` → open http://localhost:5000 and send a test message

## Deploy (Render / Railway – one service runs both site and API)
- Build command: `npm install && npm run build`
- Start command: `npm start`
- Environment variables: copy from `.env.example` (set `NODE_ENV=production`)
Note: Vercel/Netlify static hosting will NOT run the backend; use Render/Railway,
or host the frontend elsewhere and set `VITE_API_URL` (frontend) + `CLIENT_ORIGIN` (server).
Free hosts have temporary disks: the email is your main inbox; the saved file
(`server/data/messages.jsonl`) is only a safety copy.

## Read saved messages
Set `ADMIN_TOKEN` in `.env`, then:
    curl -H "Authorization: Bearer YOUR_TOKEN" https://your-site/api/admin/messages
