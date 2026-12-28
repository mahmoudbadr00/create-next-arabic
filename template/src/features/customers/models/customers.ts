import { apiRequest, type Paginator } from "@/lib/api/client";
import type { Page } from "@/types/pagedList";
import type { CustomerDto } from "../interfaces/CustomerApi";
import type { CustomerFormValues, CustomersQuery, CustomerView } from "../interfaces/CustomerView";
import { customersRoutes } from "../routes/routes";
import { toCustomerPayload, toCustomersPage } from "../utils/customerMappers";

/** The data layer: the only module that knows where customers come from. */

/**
 * --------------------------------------------------
 *  Functions
 * --------------------------------------------------
 */

export const listCustomers = async (query: CustomersQuery, signal?: AbortSignal): Promise<Page<CustomerView>> =>
  toCustomersPage(await apiRequest<Paginator<CustomerDto>>(customersRoutes.index, { query: { ...query }, signal }));

export const createCustomer = (values: CustomerFormValues): Promise<unknown> =>
  apiRequest(customersRoutes.create, { method: "POST", body: toCustomerPayload(values) });

export const updateCustomer = (id: number, values: CustomerFormValues): Promise<unknown> =>
  apiRequest(customersRoutes.update(id), { method: "PUT", body: toCustomerPayload(values) });

export const deleteCustomer = (id: number): Promise<unknown> =>
  apiRequest(customersRoutes.delete(id), { method: "DELETE" });
