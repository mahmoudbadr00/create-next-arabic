#!/usr/bin/env node
/**
 * Creates a feature with the same anatomy as `features/customers`: a paged,
 * searchable list wired from the endpoint to the page.
 *
 *   npm run feature -- <name> <Arabic title>
 *   npm run feature -- order-items "بنود الطلبات"
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const src = join(dirname(fileURLToPath(import.meta.url)), "..", "src");

/**
 * --------------------------------------------------
 *  Functions
 * --------------------------------------------------
 */

const fail = (message) => {
  console.error(message);
  process.exit(1);
};

/** Adds an import and a spread to a file that collects one line per feature. */
const register = (path, importLine, spread) => {
  const text = readFileSync(path, "utf8").replace(/\r\n/g, "\n");
  const imports = [...text.matchAll(/^import .*;$/gm)];
  const spreads = [...text.matchAll(/^( *)\.\.\.\w+,$/gm)];
  const lastImport = imports.at(-1);
  const lastSpread = spreads.at(-1);
  if (!lastImport || !lastSpread) fail(`Could not find where to register the feature in ${path}.`);

  const afterImport = lastImport.index + lastImport[0].length;
  const afterSpread = lastSpread.index + lastSpread[0].length;
  return [
    text.slice(0, afterImport),
    `\n${importLine}`,
    text.slice(afterImport, afterSpread),
    `\n${lastSpread[1]}${spread},`,
    text.slice(afterSpread),
  ].join("");
};

/**
 * --------------------------------------------------
 *  Variables
 * --------------------------------------------------
 */

const [name, arabicTitle] = process.argv.slice(2);
if (!name || !arabicTitle) fail('Usage: npm run feature -- <name> <Arabic title>\nExample: npm run feature -- orders "الطلبات"');
if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) fail("The name must be lowercase words joined by hyphens, such as order-items.");

const Feature = name.replace(/(^|-)([a-z0-9])/g, (_match, _hyphen, letter) => letter.toUpperCase());
const feature = Feature[0].toLowerCase() + Feature.slice(1);
const title = Feature.replace(/([a-z0-9])([A-Z])/g, (_match, end, start) => `${end} ${start.toLowerCase()}`);
// "Orders" → "OrdersRow": no guessing at English singulars.
const Row = `${Feature}Row`;

const folder = join(src, "features", name);
const route = join(src, "app", "[locale]", name);
for (const path of [folder, route]) if (existsSync(path)) fail(`${path} already exists.`);

const english = JSON.parse(readFileSync(join(src, "messages/en/common.json"), "utf8"));
if (title in english) fail(`"${title}" is already a message. Choose another name.`);

const files = {
  [join(folder, `interfaces/${Feature}Api.ts`)]: `/** One row as the backend sends it. */
export interface ${Row}Dto {
  id: number;
  name: string;
}
`,
  [join(folder, `interfaces/${Feature}View.ts`)]: `import type { LoadingStatus, Page } from "@/types/pagedList";

/** One row as the screens use it. */
export interface ${Row} {
  id: number;
  name: string;
}

export interface ${Feature}Query {
  page: number;
  search: string;
}

/** Everything \`use${Feature}\` returns. */
export interface ${Feature}Surface extends Page<${Row}> {
  query: ${Feature}Query;
  loading: LoadingStatus;
  error: string | null;
  setQuery: (patch: Partial<${Feature}Query>) => void;
  retry: () => void;
}
`,
  [join(folder, "routes/routes.ts")]: `/** ${title} endpoints. A URL is never written anywhere else. */
export const ${feature}Routes = {
  index: "${name}",
} as const;
`,
  [join(folder, `models/${feature}.ts`)]: `import { apiRequest, type Paginator } from "@/lib/api/client";
import type { Page } from "@/types/pagedList";
import type { ${Row}Dto } from "../interfaces/${Feature}Api";
import type { ${Feature}Query, ${Row} } from "../interfaces/${Feature}View";
import { ${feature}Routes } from "../routes/routes";
import { to${Feature}Page } from "../utils/${feature}Mappers";

/** The data layer: the only module that knows where the rows come from. */
export const list${Feature} = async (query: ${Feature}Query, signal?: AbortSignal): Promise<Page<${Row}>> =>
  to${Feature}Page(await apiRequest<Paginator<${Row}Dto>>(${feature}Routes.index, { query: { ...query }, signal }));
`,
  [join(folder, `utils/${feature}Mappers.ts`)]: `import type { Paginator } from "@/lib/api/client";
import type { Page } from "@/types/pagedList";
import type { ${Row}Dto } from "../interfaces/${Feature}Api";
import type { ${Row} } from "../interfaces/${Feature}View";

export const to${Feature}Page = (paginator: Paginator<${Row}Dto>): Page<${Row}> => ({
  rows: paginator.data.map(({ id, name }) => ({ id, name })),
  page: paginator.current_page,
  lastPage: paginator.last_page,
  total: paginator.total,
});
`,
  [join(folder, `store/interfaces/${feature}.ts`)]: `import type { PagedListState } from "@/types/pagedList";
import type { ${Feature}Query, ${Row} } from "../../interfaces/${Feature}View";

export type ${Feature}State = PagedListState<${Row}, ${Feature}Query>;
`,
  [join(folder, `store/initials/${feature}.ts`)]: `import { createPagedListState } from "@/utils/pagedList";
import type { ${Feature}State } from "../interfaces/${feature}";

export const initial${Feature}State: ${Feature}State = createPagedListState({ page: 1, search: "" });
`,
  [join(folder, `store/slices/${feature}Slice.ts`)]: `import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { toMutationFailure } from "@/lib/forms/fieldErrors";
import type { MutationFailure } from "@/types/mutation";
import type { Page } from "@/types/pagedList";
import { applyFulfilled, applyInvalidate, applyPending, applyQuery, applyRejected } from "@/utils/pagedList";
import type { ${Feature}Query, ${Row} } from "../../interfaces/${Feature}View";
import { list${Feature} } from "../../models/${feature}";
import { initial${Feature}State } from "../initials/${feature}";

/**
 * --------------------------------------------------
 *  Mutations
 * --------------------------------------------------
 */

export const fetch${Feature} = createAsyncThunk<Page<${Row}>, ${Feature}Query, { rejectValue: MutationFailure }>(
  "${feature}/fetch",
  (query, { signal, rejectWithValue }) =>
    list${Feature}(query, signal).catch((error) => rejectWithValue(toMutationFailure(error))),
);

/**
 * --------------------------------------------------
 *  Reducers
 * --------------------------------------------------
 */

const ${feature}Slice = createSlice({
  name: "${feature}",
  initialState: initial${Feature}State,
  reducers: {
    set${Feature}Query: (state, action: PayloadAction<Partial<${Feature}Query>>) => applyQuery(state, action.payload),
    invalidate${Feature}: applyInvalidate,
  },
  extraReducers: (builder) =>
    builder
      .addCase(fetch${Feature}.pending, applyPending)
      .addCase(fetch${Feature}.fulfilled, applyFulfilled)
      .addCase(fetch${Feature}.rejected, applyRejected),
});

export const { set${Feature}Query, invalidate${Feature} } = ${feature}Slice.actions;

export default ${feature}Slice.reducer;
`,
  [join(folder, "store/store.ts")]: `import ${feature}Reducer from "./slices/${feature}Slice";

const ${Feature}Store = { ${feature}Reducer };

export default ${Feature}Store;
`,
  [join(folder, `hooks/use${Feature}.ts`)]: `"use client";

import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "@/store/interfaces/Store";
import type { ${Feature}Query, ${Feature}Surface } from "../interfaces/${Feature}View";
import { fetch${Feature}, invalidate${Feature}, set${Feature}Query } from "../store/slices/${feature}Slice";

/** The feature's entire read and write surface. */
export function use${Feature}(): ${Feature}Surface {
  const dispatch = useDispatch<AppDispatch>();

  /**
   * --------------------------------------------------
   *  Reducers
   * --------------------------------------------------
   */
  const { rows, page, lastPage, total, query, revision, loading, error } = useSelector(
    (state: RootState) => state.${feature}Reducer,
  );

  /**
   * --------------------------------------------------
   *  Methods
   * --------------------------------------------------
   */
  const setQuery = useCallback(
    (patch: Partial<${Feature}Query>) => void dispatch(set${Feature}Query(patch)),
    [dispatch],
  );
  const retry = useCallback(() => void dispatch(invalidate${Feature}()), [dispatch]);

  /**
   * --------------------------------------------------
   *  Mutations
   * --------------------------------------------------
   */
  useEffect(() => {
    // Aborting the previous request keeps a slow answer from replacing a newer one.
    const request = dispatch(fetch${Feature}(query));
    return () => request.abort();
  }, [dispatch, query, revision]);

  return { rows, page, lastPage, total, query, loading, error, setQuery, retry };
}
`,
  [join(folder, `components/${Feature}Screen.tsx`)]: `"use client";

import { Button } from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Pagination from "@/components/ui/Pagination";
import { useI18n } from "@/context/I18nProvider";
import { use${Feature} } from "../hooks/use${Feature}";

export default function ${Feature}Screen() {
  const { t } = useI18n();

  /**
   * --------------------------------------------------
   *  Reducers
   * --------------------------------------------------
   */
  const { rows, page, lastPage, loading, error, setQuery, retry } = use${Feature}();

  /**
   * --------------------------------------------------
   *  Render
   * --------------------------------------------------
   */
  const renderList = () => {
    if (loading === "failed") {
      return (
        <div role="alert">
          <EmptyState
            title={error ?? t("Something went wrong. Please try again.")}
            action={<Button onClick={retry}>{t("Try again")}</Button>}
          />
        </div>
      );
    }
    if (rows.length === 0) {
      return <EmptyState title={loading === "succeeded" ? t("Nothing here yet.") : t("Loading…")} />;
    }
    return (
      <>
        <ul aria-busy={loading === "pending"} className="divide-y divide-outline">
          {rows.map((row) => (
            <li key={row.id} className="px-4 py-3">
              {row.name}
            </li>
          ))}
        </ul>
        <Pagination page={page} lastPage={lastPage} onChange={(next) => setQuery({ page: next })} />
      </>
    );
  };

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">{t("${title}")}</h1>
      <section className="rounded-xl border border-outline bg-surface">{renderList()}</section>
    </>
  );
}
`,
  [join(route, "page.tsx")]: `import type { Metadata } from "next";

import ${Feature}Screen from "@/features/${name}/components/${Feature}Screen";
import { defaultLocale, isLocale } from "@/lib/i18n/config";
import { getTranslate } from "@/lib/i18n/server";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: getTranslate(isLocale(locale) ? locale : defaultLocale)("${title}") };
}

export default function ${Feature}Page() {
  return <${Feature}Screen />;
}
`,
  [join(src, `messages/en/${name}.json`)]: `${JSON.stringify({ [title]: title }, null, 2)}\n`,
  [join(src, `messages/ar/${name}.json`)]: `${JSON.stringify({ [title]: arabicTitle }, null, 2)}\n`,
};

for (const locale of ["en", "ar"]) {
  const index = join(src, `messages/${locale}/index.ts`);
  files[index] = register(index, `import ${feature} from "./${name}.json";`, `...${feature}`);
}
const store = join(src, "store/store.ts");
files[store] = register(store, `import ${Feature}Store from "@/features/${name}/store/store";`, `...${Feature}Store`);

/**
 * --------------------------------------------------
 *  Mutations
 * --------------------------------------------------
 */

for (const [path, content] of Object.entries(files)) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
}

console.log(`Created src/features/${name} and the page /${name}.

Next:
  1. Point models/${feature}.ts at your endpoint. It asks for GET /${name}.
  2. Describe a row in interfaces/, and map it in utils/${feature}Mappers.ts.
  3. Add the page to src/components/constants/navigation.ts.`);
