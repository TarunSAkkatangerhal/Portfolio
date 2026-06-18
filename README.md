# Personal Brand Portal

An immersive one-page personal portal for Tarun Akkatangerhal, an AI engineering student, built with Next.js, Tailwind CSS, Framer Motion, React Three Fiber, and a small Edge contact API.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Contact Form

The contact endpoint works locally without email credentials and returns a success state. To enable real email delivery through Resend, create `.env.local` from `.env.example` and set:

```bash
RESEND_API_KEY=...
CONTACT_TO_EMAIL=you@example.com
CONTACT_FROM_EMAIL="Portal Contact <onboarding@resend.dev>"
```

## Useful Commands

```bash
npm run build
npm run start
```

## Hidden Interactions

Press `Ctrl + Shift + T` for the secret terminal. Try `help`, `ls projects`, `curl resume`, and `matrix`.
