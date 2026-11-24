# URL Shortener

A small Next.js app that turns long links into short ones, with optional custom aliases, stored in Postgres.

## Features

- Paste a long URL and get a short link back.
- Random 6-character short codes, made with `nanoid`.
- Optional custom alias. Only letters, numbers, `-` and `_` are allowed.
- Live alias check while you type (debounced, 3+ characters). The field shows if the alias is free or taken.
- Basic URL validation before saving.
- One-click copy of the short link to the clipboard.
- Visiting `/<shortcode>` redirects to the original URL. Unknown codes show a "Short URL not found" page.
- Server Actions handle create, lookup and availability checks. There is no separate API server.
- A setup route (`/api/setup`) creates the `urls` table if it does not exist.
- Animated card UI built with Framer Motion and shadcn/ui-style components.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router, Server Actions)
- React 19 and TypeScript
- Tailwind CSS 4 and `tw-animate-css`
- shadcn/ui-style components on Radix UI (`@radix-ui/react-label`, `@radix-ui/react-slot`)
- `class-variance-authority`, `clsx`, `tailwind-merge`
- Framer Motion
- Lucide icons
- `@vercel/postgres` for the database
- `nanoid` for short codes
- ESLint 9 with `eslint-config-next`

## Getting started

### 1. Clone and install

```bash
git clone https://github.com/Sakebul-islam/url-shortener.git
cd url-shortener
npm install
```

### 2. Environment variables

The app uses `@vercel/postgres`, which reads its connection string from the environment.
Create a `.env.local` file with:

```bash
POSTGRES_URL=
```

If you link a Vercel Postgres database to the project, Vercel adds this variable for you.

### 3. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Create the table

Visit [http://localhost:3000/api/setup](http://localhost:3000/api/setup) once. It creates this table:

| Column         | Type                     |
| -------------- | ------------------------ |
| `id`           | `SERIAL` primary key     |
| `original_url` | `TEXT`, required         |
| `short_code`   | `TEXT`, required, unique |
| `created_at`   | timestamp with time zone |

### Other scripts

```bash
npm run build   # production build
npm run start   # start the production server
npm run lint    # run ESLint
```

## Project structure

```
url-shortener/
├── app/
│   ├── [shortcode]/page.tsx   # redirect page for short links
│   ├── api/setup/route.ts     # creates the urls table
│   ├── actions.ts             # server actions: create, lookup, availability
│   ├── layout.tsx
│   └── page.tsx               # home page with the form
├── components/
│   ├── ui/                    # button, card, input, label, alert, skeleton
│   └── url-shortener-form.tsx # main form component
├── lib/
│   ├── db.ts                  # table creation SQL
│   └── utils.ts               # cn() helper
└── public/
```

## Author

Built by [Sakebul Islam](https://sakebul.com) · [LinkedIn](https://www.linkedin.com/in/sakebul-islam)
