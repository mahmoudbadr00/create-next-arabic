# My app

Next.js, Arabic first. Created with [create-next-arabic](https://github.com/mahmoudbadr00/create-next-arabic).

```bash
npm run dev        # http://localhost:3000
npm run verify     # typecheck, lint, test, build
npm run feature -- orders "الطلبات"
```

## Structure

```
src/
├── app/[locale]/        routes: resolve the params, render a feature
├── app/api/             the demo backend; delete it once you have your own
├── components/          shared UI: layouts, ui, form, chrome, i18n
├── context/             language and theme
├── features/<domain>/   almost everything lives here
├── hooks/               shared hooks
├── lib/                 API client, i18n, form errors, preferences
├── messages/<locale>/   one JSON file per feature
├── store/               the root Redux store
├── types/ and utils/    shared types and pure functions
└── proxy.ts             sends paths without a locale to the default one
```

A feature is one vertical slice. Each folder answers one question:

| Folder | Question |
| --- | --- |
| `interfaces/` | What does the backend send, and what do the screens use? |
| `routes/` | What is the endpoint? |
| `models/` | Where does the data come from? The only place that calls the backend. |
| `utils/` | How does one shape become the other? |
| `store/` | What is the current state? |
| `hooks/` | What may a component read and do? |
| `validations/` | Is this input acceptable? |
| `constants/` | What never changes? |
| `components/` | What does it look like? |

`features/customers` is the reference. Read it once and you know the rest.

ESLint enforces the borders: shared code cannot import a feature, only `models/` can call `apiRequest`, and links go through `@/components/i18n/Link`.

## Connect your backend

Set `NEXT_PUBLIC_API_URL` in `.env.local`, then delete `src/app/api`. The client in `src/lib/api/client.ts` expects:

| Case | Status | Body |
| --- | --- | --- |
| Success | 2xx | `{ "data": … }` |
| A list | 200 | `{ "data": { "data": [], "current_page": 1, "last_page": 1, "per_page": 10, "total": 0 } }` |
| Invalid input | 422 | `{ "errors": { "phone": ["…"] } }` |
| Other failures | 4xx, 5xx | `{ "message": "…" }` |

If yours answers differently, that file is the one to change. An `Authorization` header goes there too.

## Text and languages

Messages are keyed by the English sentence: `t("Add customer")`. Add each one to `messages/en` and `messages/ar`. A missing translation is a type error.

- Server components and route handlers: `getTranslate(locale)` from `@/lib/i18n/server`.
- Client components: `useI18n()`.
- Default language: `defaultLocale` in `src/lib/i18n/config.ts`.

## Right to left

Use logical classes: `ms-4`, `pe-2`, `text-start`. Wrap a phone number, an email or a code in `<bdi dir="ltr">`, and give its input `dir="ltr"`.

## Errors in forms

A validation message goes under its field. Any other failure goes to a toast. `useMutationReporter` and `applyFieldErrors` do both; see `CustomerFormModal`.
