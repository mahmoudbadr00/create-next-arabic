import { createAsyncThunk, createSlice, isAnyOf, type PayloadAction } from "@reduxjs/toolkit";

import { toMutationFailure } from "@/lib/forms/fieldErrors";
import type { MutationFailure } from "@/types/mutation";
import type { Page } from "@/types/pagedList";
import { applyFulfilled, applyInvalidate, applyPending, applyQuery, applyRejected } from "@/utils/pagedList";
import type { CustomerFormValues, CustomersQuery, CustomerView } from "../../interfaces/CustomerView";
import { createCustomer, deleteCustomer, listCustomers, updateCustomer } from "../../models/customers";
import { initialCustomersState } from "../initials/customers";

interface ThunkConfig {
  rejectValue: MutationFailure;
}

/**
 * --------------------------------------------------
 *  Mutations
 * --------------------------------------------------
 */

export const fetchCustomers = createAsyncThunk<Page<CustomerView>, CustomersQuery, ThunkConfig>(
  "customers/fetch",
  (query, { signal, rejectWithValue }) =>
    listCustomers(query, signal).catch((error) => rejectWithValue(toMutationFailure(error))),
);

export const createCustomerThunk = createAsyncThunk<unknown, CustomerFormValues, ThunkConfig>(
  "customers/create",
  (values, { rejectWithValue }) =>
    createCustomer(values).catch((error) => rejectWithValue(toMutationFailure(error))),
);

export const updateCustomerThunk = createAsyncThunk<
  unknown,
  { id: number; values: CustomerFormValues },
  ThunkConfig
>("customers/update", ({ id, values }, { rejectWithValue }) =>
  updateCustomer(id, values).catch((error) => rejectWithValue(toMutationFailure(error))),
);

export const deleteCustomerThunk = createAsyncThunk<unknown, number, ThunkConfig>(
  "customers/delete",
  (id, { rejectWithValue }) => deleteCustomer(id).catch((error) => rejectWithValue(toMutationFailure(error))),
);

/**
 * --------------------------------------------------
 *  Reducers
 * --------------------------------------------------
 */

const customersSlice = createSlice({
  name: "customers",
  initialState: initialCustomersState,
  reducers: {
    setCustomersQuery: (state, action: PayloadAction<Partial<CustomersQuery>>) => applyQuery(state, action.payload),
    invalidateCustomers: applyInvalidate,
  },
  extraReducers: (builder) =>
    builder
      .addCase(fetchCustomers.pending, applyPending)
      .addCase(fetchCustomers.fulfilled, applyFulfilled)
      .addCase(fetchCustomers.rejected, applyRejected)
      // Backend first: a write changes nothing here, it only makes the list ask again.
      .addMatcher(
        isAnyOf(createCustomerThunk.fulfilled, updateCustomerThunk.fulfilled, deleteCustomerThunk.fulfilled),
        applyInvalidate,
      ),
});

export const { setCustomersQuery, invalidateCustomers } = customersSlice.actions;

export default customersSlice.reducer;
