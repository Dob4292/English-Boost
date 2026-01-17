# English Boost Academy — Website (Next.js)

This is a ready-to-upload website project.

## Quick start (local)
1. Install Node.js (LTS)
2. In this folder:
   ```bash
   npm install
   npm run dev
   ```
3. Open http://localhost:3000

## Deploy (recommended): GitHub → Vercel
1. Create a new GitHub repository
2. Upload all files from this folder
3. Go to Vercel → New Project → import the repo → Deploy

## Add booking + contact links (optional)
In Vercel → Project → Settings → Environment Variables:
- `NEXT_PUBLIC_BOOKING_URL` (Calendly/Acuity link)
- `NEXT_PUBLIC_CONTACT_EMAIL` (your email)
- `NEXT_PUBLIC_WHATSAPP_URL` (your WhatsApp click-to-chat link)

After adding env vars, redeploy.

## Customize pricing
Edit: `components/siteData.ts`
