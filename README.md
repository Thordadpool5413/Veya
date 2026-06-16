# Veya

Veya is a privacy-first body, mood, journal, comfort, and menstrual education companion for ages 10 through 18.

## Setup

```bash
npm install
npm run dev
```

## Environment Variables

The MVP runs in local mock mode without database credentials.

- `DATABASE_URL` - PostgreSQL connection string for future Prisma-backed persistence
- `NEXT_PUBLIC_APP_NAME` - optional display name override

If `DATABASE_URL` is missing, the app stays in mock local data mode and still runs immediately.

## Database

The Prisma schema lives in [`prisma/schema.prisma`](./prisma/schema.prisma).

Current behavior:

- The UI persists to local mock data first.
- The schema mirrors the intended production model set.
- A future server-backed Prisma integration can use the schema without redesigning the app.

## Mock Mode

Mock mode is the default.

- Profile and journal data stay on-device in local storage.
- The Ask page uses a local safety engine instead of calling a live AI API.
- The companion profile saves tone and answer depth so Veya can feel more personal.
- Data export downloads the current local state as JSON.

## Test Commands

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Safety Limitations

- No diagnosis
- No prescribing
- No medication dosing
- No dieting advice
- No adult fertility framing for younger users
- No automatic parent access to private journal entries
- No ads, data sale, public profiles, social feed, or location tracking

## Production Review Checklist

- Verify guardian consent flow for ages 10 through 12
- Verify companion tone and answer depth controls across onboarding and Me
- Review privacy copy with counsel
- Review health boundaries with a clinician
- Review export and deletion behavior with privacy counsel
- Review App Store privacy disclosures before release
- Validate Ask Veya safety behavior with edge-case prompts
- Decide which premium capabilities are reserved for subscribers
- Decide when and how to enable a real database and remote sync

## Known Limitations

- The MVP currently uses local mock persistence.
- Delete account clears local on-device data only.
- Live AI is intentionally disabled in the MVP.
- Push notifications, account auth, and remote sharing are not implemented yet.
