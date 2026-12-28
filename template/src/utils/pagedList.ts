import type { MutationFailure } from "@/types/mutation";
import type { Page, PagedListState } from "@/types/pagedList";

/**
 * The reducers every paged list shares. A slice wires them up instead of
 * writing its own, so two lists cannot drift apart.
 */

/**
 * --------------------------------------------------
 *  Functions
 * --------------------------------------------------
 */

export function createPagedListState<Row, Query extends { page: number }>(
  query: Query,
): PagedListState<Row, Query> {
  return { rows: [], page: 1, lastPage: 1, total: 0, query, revision: 0, loading: "idle", error: null };
}

/** Any change but a page change goes back to page 1. */
export function applyQuery<Row, Query extends { page: number }>(
  state: PagedListState<Row, Query>,
  patch: Partial<Query>,
): void {
  state.query = { ...state.query, page: 1, ...patch };
}

export function applyInvalidate(state: PagedListState<unknown, { page: number }>): void {
  state.revision += 1;
}

export function applyPending(state: PagedListState<unknown, { page: number }>): void {
  state.loading = "pending";
  state.error = null;
}

export function applyFulfilled<Row>(
  state: PagedListState<Row, { page: number }>,
  { payload }: { payload: Page<Row> },
): void {
  Object.assign(state, payload);
  state.loading = "succeeded";
  // Deleting the last row of the last page leaves us on a page that is gone.
  if (payload.rows.length === 0 && state.query.page > payload.lastPage) state.query.page = payload.lastPage;
}

export function applyRejected(
  state: PagedListState<unknown, { page: number }>,
  action: { meta: { aborted: boolean }; payload?: MutationFailure },
): void {
  // Aborted means replaced by a newer request, not failed.
  if (action.meta.aborted) return;
  state.loading = "failed";
  state.error = action.payload?.message ?? null;
}
