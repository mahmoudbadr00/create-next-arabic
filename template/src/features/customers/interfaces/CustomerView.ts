import type { MutationFailure } from "@/types/mutation";
import type { LoadingStatus, Page } from "@/types/pagedList";
import type { CustomerStatus } from "./CustomerApi";

/** A customer as the screens use it. */
export interface CustomerView {
  id: number;
  name: string;
  phone: string;
  email: string;
  status: CustomerStatus;
  createdAt: string;
}

export type CustomerFormValues = Pick<CustomerView, "name" | "phone" | "email" | "status">;

export interface CustomersQuery {
  page: number;
  search: string;
  /** "" means every status. */
  status: CustomerStatus | "";
}

/** Everything `useCustomers` returns. */
export interface CustomersSurface extends Page<CustomerView> {
  query: CustomersQuery;
  loading: LoadingStatus;
  error: string | null;
  setQuery: (patch: Partial<CustomersQuery>) => void;
  retry: () => void;
  /** The writes resolve to null on success, or to the failure the form should show. */
  create: (values: CustomerFormValues) => Promise<MutationFailure | null>;
  update: (id: number, values: CustomerFormValues) => Promise<MutationFailure | null>;
  remove: (id: number) => Promise<MutationFailure | null>;
}
