# What is planted in demo-express

The mistakes put in this repository on purpose, each with the file it is
in and the code of the [Deedle rule](https://deedle.dev/rules) that finds
it. Most sit beside the same job done properly, which no rule should
report.
A row with the code `none` looks like a mistake and isn't one.

## Who can reach what

| File | Mistake | Code |
|---|---|---|
| `src/routes/posts.js` | `DELETE /api/posts/:id` deletes any post, with no login | SEC031 |
| `src/routes/users.js` | `DELETE /api/users/:id` deletes any user's account, with no login. Only an admin should, so it is High | SEC031 |
| `src/routes/comments.js` | `POST .../comments/:id/flag` lets anyone flag a comment: its step takes a guest cookie in place of the login (`PATCH .../:id/hide` takes the login alone) | SEC031 |
| `src/routes/comments.js` | `POST .../comments/:id/pin` lets anyone pin a comment: `withViewer` tests the login only inside the `res.json` it sets up for later (`POST .../:id/remove` reads the key header through `headerValue`, and `PATCH .../:id/restore` has a login that is on unless the deployment turns it off) | SEC031 |
| `src/routes/posts.js` | `PATCH /api/posts/:id/publish` publishes the post the request names, whoever wrote it (`PUT /api/posts/:id` names the author in its query) | SEC035 |
| `src/routes/posts.js` | `DELETE /api/posts/revisions/:id` deletes the revision the request names. A revision holds no user, but its post points at its author, so it is someone's | SEC035 |
| `src/routes/users.js` | `GET /api/users` lists every user and their email, to anyone | Listed: sends private records (SEC032) |
| `src/routes/purchases.js` | `GET /api/purchases/:number` sends any reader's purchase to anyone, by its number, which counts up. Only `GET /api/purchases`, behind a login, reads purchases otherwise, and only the reader's own | Listed: sends private records (SEC032) |
| `src/app.js` | Serves the whole project as files, the server's code and its settings with it | SEC101 |
| `src/app.js` | The login check for `/api/staff` is put on below the staff routes, so it never runs (`/api/files` has its check in front, in the same call) | SEC115 |
| `src/routes/staff.js` | `POST /api/staff/readers/:id/role` gives any account any role, with no login. The file says `app.js` asks for one, and only the order of two lines there says it doesn't | SEC031 |
| `src/routes/staff.js` | `GET /api/staff/readers` sends every user's name, email and role to anyone, for the same reason | Listed: sends private records (SEC032) |

`DELETE /api/drafts`, in `src/routes/drafts.js`, runs the closure
`makeAction` makes in `src/lib/actions.js`. It checks the login cookie
before the work and answers 401 where that fails, so the route is behind
a login. It is no mistake.

## Signing in

| File | Mistake | Code |
|---|---|---|
| `src/routes/auth.js` | `sign-in` compares the password as it was typed, though `sign-up` hashes it | SEC074 |
| `src/routes/auth.js` | `sign-in` sets a login cookie any script on the page can read (`sign-up` sets it `httpOnly`) | SEC094 |
| `src/routes/auth.js` | `reset-password` looks the user up by the token as it was sent, so `{"$ne": null}` matches anyone's | SEC086 |
| `src/routes/auth.js` | `sign-out` sends the visitor to whatever address the link says | SEC068 |
| `src/lib/partners.js` | A token read without checking its signature | SEC061 |
| `src/routes/users.js` | `PATCH /me/password` saves the new password as it was typed, though `sign-up` hashes it | SEC076 |
| `src/routes/auth.js` | `sign-in` sets the login cookie with no SameSite, so another site can post the file uploads in `src/routes/imports.js` as the visitor | SEC114 |

`GET /api/posts/by-author`, in `src/routes/posts.js`, puts the query's
`author` in a filter as it was sent, and that is right here: `src/app.js`
sets the query parser to `simple` before its routes, which reads a query
as text, never as an object.

## The data

| File | Mistake | Code |
|---|---|---|
| `src/routes/posts.js` | `POST /api/posts` saves the whole body, so a visitor can set any field of the post | SEC091 |
| `src/routes/posts.js` | The home page looks up each post's author, one query each (`GET /:id` uses `populate`) | QRY001 |
| `src/routes/posts.js` | The drafts are fetched and then filtered in JavaScript | QRY063 |
| `src/routes/auth.js` | `sign-up` counts the users with an email only to see whether there is one | QRY066 |
| `src/routes/stats.js` | Counts posts, drafts and comments one after another, though none needs another's answer (`GET /api/users/:userId` asks for its two together) | QRY065 |
| `src/routes/stats.js` | `GET /database` makes a `MongoClient` of its own each time, apart from Mongoose's connection | QRY059 |
| `src/models/user.js` | `reset-password` filters by `resetToken`, which has no index (`email` is unique, and `Post.author` has `index: true`) | MOD015 |
| `src/routes/payments.js` | `POST /cancel` waits for Stripe inside a transaction, which holds the user's record until Stripe answers | QRY067 |

The reports are kept in PostgreSQL, apart from the blog, in the tables
`db/reports.sql` makes. `src/lib/reports.js` writes their SQL out itself.

| File | Mistake | Code |
|---|---|---|
| `src/lib/reports.js` | `activeAuthors` compares with `= NULL`, which is never true | QRY069 |
| `src/lib/reports.js` | `signupsOn` wraps `created_at` in `DATE()`, so its index is never used | QRY070 |
| `src/lib/reports.js` | `featuredPost` sorts every post at random to keep one | QRY071 |
| `src/lib/reports.js` | `searchTitles` looks for `%words%`, which reads every title | QRY072 |
| `src/lib/reports.js` | `authorsWithoutPosts` uses `NOT IN` over `posts.author_id`, which can hold NULL | QRY073 |
| `src/lib/reports.js` | `removeReport` is given an id and deletes every report | QRY068 |
| `src/lib/reports.js` | `viewsOf` asks for the views of one post at a time | QRY002 |

## Answering

| File | Mistake | Code |
|---|---|---|
| `src/routes/posts.js` | `GET /:id` answers 404 and goes on to answer again | QRY087 |
| `src/routes/stats.js` | Async routes with no `try` and no `asyncHandler`, which Express 4 never sees fail | QRY086 |
| `src/routes/auth.js` | `reset-password` hashes with `bcrypt.hashSync`, which holds up every other request while it runs | QRY042 |
| `mailer/index.js` | The same in the mailer | QRY086 |
| `src/middleware/errors.js` | The error handler takes three parameters, so Express never calls it for an error | STR076 |
| `src/routes/files.js` | Uses a part of the address as a path | SEC079 |
| `src/routes/preview.js` | Fetches whatever address it is given, and reads the answer without checking it | SEC080, QRY097 |
| `src/routes/files.js` | `GET /exports/:name` goes through `safeName`, which only makes the name lower case, so `..%2F` still leaves the folder (`GET /exports/files/:name` keeps only its last part) | SEC079 |
| `src/routes/files.js` | `GET /themes/current` opens the theme its cookie names. cookie-parser's `signedCookie` gives back a cookie with no `s:` mark as it was sent, so `../` in it leaves the themes folder (`GET /themes/current/checked` holds it to the themes there are) | SEC079 |
| `src/routes/files.js` | `GET /tools/noted/:name` tests the name against its list, but `warn` only writes to the log, so any name goes on to the file (`GET /tools/:name` calls `refuse`, which always throws) | SEC079 |
| `src/routes/imports.js` | `POST /authors` puts each line of an uploaded file into the SQL's text (`POST /authors/bulk` hands them over apart) | SEC026 |
| `src/routes/preview.js` | `POST /thumbnail` runs a shell command with the name as shell-quote's `quote` gave it. The scan has none of shell-quote's code, so whether that is safe is not known, and the finding is a guess that says so | SEC021 |
| `mailer/index.js` | `GET /sent/count` reads the whole log of sent mail with `readFileSync`, which holds up every other request while it reads, though the handler is not `async` | QRY042 |
| `mailer/index.js` | `GET /sent/count` makes a regular expression of the address it is sent, so a crafted one can take seconds on each line | SEC113 |

## Not connected

| File | Mistake | Code |
|---|---|---|
| `src/routes/tags.js` | A router no app mounts | STR026 |
| `src/routes/users.js` | `GET /me` comes after `GET /:id`, which answers it first | STR027 |
| `src/routes/users.js` | `GET /:userId` is the same address as `GET /:id` | STR055 |
| `src/routes/comments.js` | `GET /` reads `req.params.postId`, from the path the router is mounted under, and the router is made without `mergeParams` | STR077 |
| `mailer/index.js` | Reads `req.body`, and nothing in the mailer reads a body in (`src/app.js` has `express.json()`) | STR075 |

## Secrets and failures

| File | Mistake | Code |
|---|---|---|
| `src/lib/accounts.js` | A token for the API is signed with no expiry (`tokenFor` in `src/routes/auth.js` gives one) | SEC062 |
| `src/lib/accounts.js` | Invite codes are made with `Math.random()` (`forgot-password` uses `crypto.randomBytes`) | SEC071 |
| `src/lib/accounts.js` | The old site's passwords are checked with MD5 | SEC070 |
| `src/lib/accounts.js` | Private notes are encrypted in ECB mode | SEC087 |
| `src/routes/auth.js` | `sign-in` writes the password it was sent to the log | SEC012 |
| `src/lib/sessions.js` | `DEBUG` is on for any value the environment gives it, `false` among them | SEC073 |
| `src/lib/sessions.js` | The Redis address holds its password | SEC077 |
| `src/lib/sessions.js` | Signing everyone out reads every key in Redis with `KEYS` | QRY055 |
| `src/lib/sessions.js` | Each user's invoices are put on S3 for anyone to read | SEC065 |
| `src/lib/sessions.js` | A session that fails to save is let go with an empty `catch` | HYG002 |
| `package.json` | multer 2.0.2 has known security advisories | VULN001 |
| `package.json` | `compression` was added with a range after the lock was made, so no file says which version runs | PROJ001 |

The Stripe webhook in `src/routes/payments.js` is mounted before
`express.json()`, reads the raw body and checks Stripe's signature, as it
should.

## Open on purpose

Anyone can reach these routes. Each is in the report's list of open
routes, with why it is no finding. None of them is a mistake.

| File | Why it is no finding | Code |
|---|---|---|
| `src/routes/contact.js` | `POST /api/contact` adds notes that only `GET /api/contact/inbox`, behind a login, reads. It fills the editors' inbox | none |
| `src/routes/auth.js` | `forgot-password` puts a token made at random in the account's row, as a password reset starts | none |
| `src/routes/setup.js` | `POST /api/setup` runs only while there is no user. It makes the first account and the first tag, as a first run's set-up does | none |
| `src/routes/purchases.js` | `GET /api/purchases/receipts/:code` finds a purchase by the key in its receipt's link, which `POST /api/purchases` makes at random for each purchase. Only someone sent the link can open it | none |
| `src/routes/purchases.js` | `GET /api/purchases/ids` lists the purchases' ids to anyone. Its read asks for the ids alone, and an id says nothing of what was bought or by whom | none |
| `src/routes/posts.js` | `GET /api/posts` sends the published posts to anyone. Other open routes send posts too, so posts are the blog's public pages and no private record | none |
