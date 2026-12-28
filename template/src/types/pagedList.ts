export type LoadingStatus = "idle" | "pending" | "succeeded" | "failed";

export interface Page<Row> {
  rows: Row[];
  page: number;
  lastPage: number;
  total: number;
}

/** State of any list the backend pages, searches and filters. */
export interface PagedListState<Row, Query extends { page: number }> extends Page<Row> {
  /** What the rows were, or are being, asked for with. */
  query: Query;
  /** Goes up when the rows went stale, which makes the surface hook refetch. */
  revision: number;
  loading: LoadingStatus;
  error: string | null;
}
