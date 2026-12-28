import { createPagedListState } from "@/utils/pagedList";
import type { CustomersState } from "../interfaces/customers";

export const initialCustomersState: CustomersState = createPagedListState({ page: 1, search: "", status: "" });
