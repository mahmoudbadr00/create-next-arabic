import type { customerStatuses } from "../constants/customerStatuses";

export type CustomerStatus = (typeof customerStatuses)[number];

/** A customer as the backend sends it. */
export interface CustomerDto {
  id: number;
  full_name: string;
  phone: string;
  email: string | null;
  status: CustomerStatus;
  created_at: string;
}

/** What the backend accepts when a customer is created or updated. */
export type CustomerPayload = Pick<CustomerDto, "full_name" | "phone" | "email" | "status">;
