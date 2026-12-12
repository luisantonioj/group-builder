# Group Builder

A web app for forming groups and assigning rooms for events. Built for the Youth Encounter of the **Bukas Loob sa Diyos (BLD) Lipa Youth Ministry**, and open to any community that needs to organize participants into groups for an event.

## Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Database Setup](#database-setup)
  - [Running the App](#running-the-app)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Testing](#testing)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## About

Running a youth event means keeping a masterlist of participants, splitting them into balanced groups, and assigning rooms, often with last-minute changes. Group Builder brings all of that into one place. Organizers register their community as an organization, invite their team, set up an event, and then build groups and room assignments on a drag-and-drop board.

The app works as a Progressive Web App (PWA), so it keeps working offline at the venue and syncs changes once the connection is back.

## Features

- **Organizations and teams**: register an organization, let teammates join it, and control access with Admin, Shepherd, and Viewer roles.
- **Events**: create and manage events, each with its own participants, groups, and rooms.
- **Masterlist**: keep a full list of participants, import them from a spreadsheet, and batch-delete records.
- **Group and room assignment**: drag-and-drop board for placing participants into groups and rooms.
- **Connection tracking**: record relationships such as siblings, classmates, or friends, and auto-detect likely connections from shared inviters, so conflicts are flagged when connected participants land in the same group.
- **Duplicate detection**: catches participants entered twice.
- **Visualizer**: see clusters of connected participants.
- **Reports**: summary charts and exports for groups and rooms.
- **Offline support**: data is cached in the browser and synced back to the server when online.
- **Data protection**: sensitive participant data is encrypted at the application layer (AES-256-GCM).

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | [Next.js 14](https://nextjs.org/) (App Router) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Database | [PostgreSQL](https://www.postgresql.org/) (hosted on [Neon](https://neon.tech/)) |
| ORM | [Prisma](https://www.prisma.io/) |
| Authentication | [NextAuth.js](https://next-auth.js.org/) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) |
| Offline storage | [Dexie.js](https://dexie.org/) (IndexedDB) and [next-pwa](https://github.com/DuCanhGH/next-pwa) |
| Drag and drop | [dnd kit](https://dndkit.com/) |
| Charts | [Recharts](https://recharts.org/) |
| Fuzzy matching | [Fuse.js](https://www.fusejs.io/) |
| Spreadsheet import/export | [SheetJS (xlsx)](https://sheetjs.com/) |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.17 or later
- npm
- A PostgreSQL database (a free [Neon](https://neon.tech/) project works well)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/luisantonioj/group-builder.git
   cd group-builder/group-builder-app
   ```

2. Install dependencies (this also generates the Prisma client):

   ```bash
   npm install
   ```

### Environment Variables

Copy the example file and fill in the values:

```bash
cp .env.example .env
```

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string, e.g. `postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require` |
| `NEXTAUTH_SECRET` | Secret used to sign sessions. Generate with `openssl rand -base64 32` |
| `NEXTAUTH_URL` | Base URL of the app, e.g. `http://localhost:3000` |
| `ENCRYPTION_KEY` | 64-character hex key for AES-256-GCM encryption. Generate with `openssl rand -hex 32` |
| `HMAC_SECRET` | 64-character hex secret for duplicate detection. Generate with `openssl rand -hex 32` |
| `NODE_ENV` | `development` locally, `production` when deployed |

> Never commit your `.env` file. It is already listed in `.gitignore`.

### Database Setup

Apply the migrations and, optionally, seed sample data:

```bash
npx prisma migrate dev
npm run prisma:seed
```

The seed creates a sample organization (`bld-youth-ministry`), an event, default groups and rooms, and an admin account:

- **Email:** `admin@bld.ph`
- **Password:** `shepherd123`

Change this password before using the app with real data.

### Running the App

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Offline (PWA) caching is turned off in development, so test it with a production build (`npm run build && npm start`).

## Available Scripts

Run these from the `group-builder-app` folder.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Run the production build |
| `npm run lint` | Lint the code with ESLint |
| `npm test` | Run the unit tests |
| `npm run prisma:generate` | Regenerate the Prisma client |
| `npm run prisma:migrate` | Create and apply a new migration |
| `npm run prisma:studio` | Open Prisma Studio to browse the database |
| `npm run prisma:seed` | Seed the database with sample data |

## Project Structure

```
group-builder/
├── group-builder-app/
│   ├── app/
│   │   ├── (app)/          # Signed-in pages: dashboard, events, masterlist, groups, rooms, visualizer, reports
│   │   ├── (auth)/         # Login, register organization, join organization
│   │   ├── (onboarding)/   # First-time event setup
│   │   ├── api/            # API routes
│   │   └── offline/        # Fallback page shown when offline
│   ├── components/         # UI components, layout shell, landing and auth pages
│   ├── lib/                # Auth, database client, encryption, sync, conflict detection, fuzzy matching
│   ├── prisma/             # Schema, migrations, and seed script
│   ├── public/             # Static assets, icons, PWA manifest
│   ├── styles/             # Theme styles
│   └── types/              # Shared TypeScript types
└── README.md
```

## Testing

Unit tests cover conflict detection, fuzzy matching, and encryption:

```bash
npm test
```

## Deployment

The app is set up for [Vercel](https://vercel.com/) with a Neon PostgreSQL database.

1. Import the repository into Vercel and set the **Root Directory** to `group-builder-app`.
2. Add the environment variables listed above, with `NEXTAUTH_URL` set to your production URL and `NODE_ENV` set to `production`.
3. Run the migrations against the production database:

   ```bash
   npx prisma migrate deploy
   ```

## Contributing

1. Create a branch from `main` (for example `feat/short-description` or `fix/short-description`).
2. Commit using [Conventional Commits](https://www.conventionalcommits.org/) (for example `feat(groups): add auto-assign`).
3. Open a pull request into `main`.

## License

No license has been chosen yet, so all rights are reserved by the author. Contact the maintainer before reusing this code.

## Acknowledgements

Built for and dedicated to the Bukas Loob sa Diyos (BLD) Lipa Youth Ministry.
