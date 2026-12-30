# Changelog

This project follows [semantic versioning](https://semver.org).

## 0.1.1

- New apps install with no `npm audit` warnings. The test tools still ask for old versions of `glob`, `minimatch` and `parse5`, so `overrides` in the app's `package.json` selects the fixed ones. Nothing in the built site was affected.

## 0.1.0

First release.

- `npx create-next-arabic <folder>` creates a Next.js 16 app in Arabic and English.
- A complete example feature: list, search, filter, pages, add, edit and delete.
- `npm run feature` creates a new feature with the same structure.
