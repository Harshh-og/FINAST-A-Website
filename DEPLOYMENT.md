# Vercel Deployment Guide

This project is ready to deploy on Vercel as a standard Next.js App Router application.

## Deployment checklist

Before deploying, make sure the following are true:

- Firestore is enabled in the Firebase project.
- The service account used by the app has Firestore access.
- The admin dashboard access key is set.
- All environment variables below are added in Vercel.

## Required environment variables

Add these in the Vercel dashboard under `Project Settings -> Environment Variables`.

### Server-side variables

- `FIREBASE_PROJECT_ID`
- `FIREBASE_CLIENT_EMAIL`
- `FIREBASE_PRIVATE_KEY`
- `ADMIN_ACCESS_KEY`

### Public client variables

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

Optional:

- `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID`

## Important Firebase note

For `FIREBASE_PRIVATE_KEY`, either of the following formats works:

- Paste the full multi-line private key directly.
- Paste the key with escaped newlines like `\n`.

The app normalizes the key during Firebase Admin initialization in [lib/firebase/admin.ts](/B:/fINASTRA/lib/firebase/admin.ts).

## Vercel CLI deployment

If you want to deploy from the terminal, use these commands:

```bash
npm install -g vercel
vercel login
vercel link
vercel env add FIREBASE_PROJECT_ID
vercel env add FIREBASE_CLIENT_EMAIL
vercel env add FIREBASE_PRIVATE_KEY
vercel env add ADMIN_ACCESS_KEY
vercel env add NEXT_PUBLIC_FIREBASE_API_KEY
vercel env add NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
vercel env add NEXT_PUBLIC_FIREBASE_PROJECT_ID
vercel env add NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
vercel env add NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
vercel env add NEXT_PUBLIC_FIREBASE_APP_ID
vercel pull --yes --environment=production
vercel --prod
```

If you prefer `npx` instead of a global install:

```bash
npx vercel login
npx vercel link
npx vercel --prod
```

## Vercel dashboard deployment

You can also deploy from the Vercel dashboard:

1. Import the Git repository into Vercel.
2. Confirm the framework is `Next.js`.
3. Confirm the build command is `npm run build`.
4. Add all required environment variables.
5. Trigger the deployment.

## Build/runtime notes

- Framework: Next.js App Router
- Build command: `npm run build`
- Output: default Next.js output on Vercel
- Firebase Admin routes run on the Node.js runtime
- No local-only runtime dependencies are required for production

## Firestore collections used by the app

The registration APIs write to these Firestore collections:

- `cr_registrations`
- `team_registrations`

The collection names are defined in [lib/firebase/queries.ts](/B:/fINASTRA/lib/firebase/queries.ts).

## Admin dashboard access

After deployment:

1. Open `/admin`
2. Enter the value of `ADMIN_ACCESS_KEY`
3. Review CR registrations, team registrations, and event breakdown data

The admin login route checks `ADMIN_ACCESS_KEY` before creating the admin session.

## Post-deployment testing

After the production deployment is live, test the following:

### 1. Test CR registration

1. Open `/register`
2. Select the CR registration tab
3. Submit a sample record
4. Confirm the success message appears
5. Confirm a new document is created in `cr_registrations`

### 2. Test team registration

1. Open `/register`
2. Select the team registration tab
3. Submit a sample team entry
4. Confirm the success message appears
5. Confirm a new document is created in `team_registrations`

### 3. Test admin dashboard

1. Open `/admin`
2. Enter `ADMIN_ACCESS_KEY`
3. Confirm the dashboard loads registration totals and recent entries

## Local verification commands

Run these before deployment if needed:

```bash
npm install
npm run lint
npm run build
```

