# create-next-arabic

[![CI](https://github.com/mahmoudbadr00/create-next-arabic/actions/workflows/ci.yml/badge.svg)](https://github.com/mahmoudbadr00/create-next-arabic/actions/workflows/ci.yml)

Start a Next.js app that is Arabic from the first screen: App Router, typed translations, right-to-left layout, an Arabic font, validated forms, and a structure that holds up as the app grows.

[اقرأ بالعربية](./README.ar.md)

![The example customers screen in Arabic](./docs/customers.png)

## Start

```bash
npx create-next-arabic my-app
cd my-app
npm run dev
```

Open http://localhost:3000. It leads to `/ar`, and `/en` is the same app in English.

Needs Node 20.9 or later.

| Option | Default | |
| --- | --- | --- |
| `--locale <ar\|en>` | `ar` | Where a URL without a language leads |
| `--use <npm\|pnpm\|yarn\|bun>` | the one you ran it with | Package manager |
| `--no-install` | | Skip installing dependencies |
| `--no-git` | | Skip creating a repository |

## What you get

- **Next.js 16 and React 19** with TypeScript, Tailwind CSS 4, Redux Toolkit, Formik and Yup.
- **Translations checked by the compiler.** A sentence that is missing in Arabic does not build.
- **Languages in the URL.** `/ar/customers` and `/en/customers` are both prerendered, and the browser downloads only the messages of the language it shows.
- **Real right-to-left.** Logical CSS throughout, and phone numbers and emails that keep their order inside Arabic text.
- **Arabic input that works.** `٠١٠٠١٢٣٤٥٦٧` is a valid phone number, and searching "احمد" finds "أحمد".
- **Form errors where they belong.** Validation messages from the server land under their fields and take focus. Other failures become a toast.
- **Dark theme** without a flash on load.
- **A working example** with search, a filter, pages, add, edit and delete, against a small demo backend inside the app.
- **Tests and lint** already passing, with one `npm run verify` for everything.

## Add a feature

```bash
npm run feature -- orders "الطلبات"
```

This writes the types, endpoint, data layer, mapper, store, hook, screen, translations and page, and registers them. It compiles and passes lint as generated. Until your backend answers `GET /orders`, the page shows an error with a retry button, never invented rows.

## Structure

```
src/
├── app/[locale]/        routes only
├── components/          shared UI
├── features/customers/
│   ├── components/      what it looks like
│   ├── constants/       what never changes
│   ├── hooks/           what a component may read and do
│   ├── interfaces/      backend shapes and screen shapes
│   ├── models/          the only place that calls the backend
│   ├── routes/          endpoints
│   ├── store/           state
│   ├── utils/           backend shape to screen shape
│   └── validations/     Yup schemas, shared with the server
├── lib/                 API client, i18n, form errors
└── messages/            ar and en, one file per feature
```

Dependencies point one way: routes, then features, then shared code. ESLint reports an import that goes back.

The [app's own README](./template/README.md) explains how to connect a backend, add text and use the form helpers.

## Good companions

Neither is included:

- [arabic-forms](https://github.com/mahmoudbadr00/arabic-forms): phone masks, national IDs, IBANs and Hijri dates for Egypt and the Gulf.
- [react-general-table](https://github.com/mahmoudbadr00/react-general-table): filters, bulk actions and CSV export.

## Develop

```bash
npm install
npm run verify     # typecheck, lint, test and build the command
npm run test:app   # create an app, install it and run its own checks
```

## License

[MIT](./LICENSE)
