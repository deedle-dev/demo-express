# demo-express

A small blog written with Express and Mongoose.

It has security holes, bugs and slow code in it **on purpose**.
It is the code behind [Deedle's example Express report](https://deedle.dev/example/express).
[Deedle](https://deedle.dev) reviews code with fixed rules and no AI.

> [!WARNING]
> Don't deploy this, and don't copy code from it. It is insecure on
> purpose. The keys and passwords in it are made up.

## What it is for

- **Read a report beside its code.** Findings in [the example report](https://deedle.dev/example/express)
  link to their lines here.
- **Try a code scanner on it.** [PLANTED.md](PLANTED.md) lists the planted
  mistakes and where each one is, so you can see what a tool finds and
  what it misses.
- **Compare wrong with right.** Most mistakes sit beside the same job done
  properly.

## What the blog does

- Posts with tags, drafts, comments and files
- Accounts: sign up, sign in and out, and reset a forgotten password
- Purchases, their receipts, and payments through Stripe
- Statistics, and pages where staff manage the readers
- A second small app that sends the emails

## Built with

- Node.js 22
- Express 4.21
- MongoDB, through Mongoose 8.8
- PostgreSQL for the reports, and Redis
- Stripe

## Layout

| Where | What |
|---|---|
| `src/server.js`, `src/app.js` | Start the app, and put it together. The routers are under `/api` |
| `src/routes/` | One router to a file: posts, comments, users, payments and more |
| `src/middleware/` | Who is signed in, and what happens when a handler fails |
| `src/models/` | The Mongoose models |
| `src/lib/` | What the routes share |
| `db/reports.sql` | The reports database |
| `mailer/` | The app that sends the emails |

## Scan it yourself

1. Fork this repository, or download it.
2. Make a free account at [deedle.dev](https://deedle.dev).
3. Pick your fork, or choose **Scan a folder** and pick your copy.

## Running it

It is made to be read and scanned, not run, so there are no set-up steps.
Some of the planted mistakes may stop parts of it from working.

## The same blog in other frameworks

[Django](https://github.com/deedle-dev/demo-django), [Flask](https://github.com/deedle-dev/demo-flask), [FastAPI](https://github.com/deedle-dev/demo-fastapi) and [Next.js](https://github.com/deedle-dev/demo-nextjs)

## Licence

[MIT](LICENSE). Use the code as you like. It has mistakes in it on purpose,
so don't build on it.
