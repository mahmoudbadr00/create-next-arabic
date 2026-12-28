import type { PagedListState } from "@/types/pagedList";
import type { CustomersQuery, CustomerView } from "../../interfaces/CustomerView";

export type CustomersState = PagedListState<CustomerView, CustomersQuery>;
