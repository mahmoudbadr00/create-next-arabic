import type { Paginator } from "@/lib/api/client";
import type { Page } from "@/types/pagedList";
import { toLatinDigits } from "@/utils/toLatinDigits";
import type { CustomerDto, CustomerPayload } from "../interfaces/CustomerApi";
import type { CustomerFormValues, CustomerView } from "../interfaces/CustomerView";

/**
 * --------------------------------------------------
 *  Functions
 * --------------------------------------------------
 */

export const toCustomerView = (dto: CustomerDto): CustomerView => ({
  id: dto.id,
  name: dto.full_name,
  phone: dto.phone,
  email: dto.email ?? "",
  status: dto.status,
  createdAt: dto.created_at,
});

export const toCustomersPage = (paginator: Paginator<CustomerDto>): Page<CustomerView> => ({
  rows: paginator.data.map(toCustomerView),
  page: paginator.current_page,
  lastPage: paginator.last_page,
  total: paginator.total,
});

export const toCustomerPayload = (values: CustomerFormValues): CustomerPayload => ({
  full_name: values.name.trim(),
  // "٠١٠٠ ١٢٣ ٤٥٦٧" and "0100-123-4567" are the same number.
  phone: toLatinDigits(values.phone).replace(/[\s()-]/g, ""),
  email: values.email.trim() || null,
  status: values.status,
});
