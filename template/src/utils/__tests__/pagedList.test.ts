import {
  applyFulfilled,
  applyInvalidate,
  applyPending,
  applyQuery,
  applyRejected,
  createPagedListState,
} from "@/utils/pagedList";

const create = () => createPagedListState<number, { page: number; search: string }>({ page: 3, search: "" });

describe("paged list reducers", () => {
  it("returns to page 1 on a new search, but not on a page change", () => {
    const state = create();
    applyQuery(state, { search: "a" });
    expect(state.query).toEqual({ page: 1, search: "a" });
    applyQuery(state, { page: 2 });
    expect(state.query).toEqual({ page: 2, search: "a" });
  });

  it("moves to the last page when the current one is gone", () => {
    const state = create();
    applyFulfilled(state, { payload: { rows: [], page: 3, lastPage: 2, total: 20 } });
    expect(state.query.page).toBe(2);
  });

  it("records a failure, but not an abort", () => {
    const state = create();
    applyPending(state);
    applyRejected(state, { meta: { aborted: true } });
    expect(state.loading).toBe("pending");
    applyRejected(state, { meta: { aborted: false }, payload: { message: "Down" } });
    expect(state).toMatchObject({ loading: "failed", error: "Down" });
  });

  it("asks for a refetch by raising the revision", () => {
    const state = create();
    applyInvalidate(state);
    expect(state.revision).toBe(1);
  });
});
