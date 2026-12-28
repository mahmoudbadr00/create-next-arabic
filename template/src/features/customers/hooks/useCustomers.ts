"use client";

import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { useMutationReporter } from "@/hooks/useMutationReporter";
import type { AppDispatch, RootState } from "@/store/interfaces/Store";
import type { CustomerFormValues, CustomersQuery, CustomersSurface } from "../interfaces/CustomerView";
import {
  createCustomerThunk,
  deleteCustomerThunk,
  fetchCustomers,
  invalidateCustomers,
  setCustomersQuery,
  updateCustomerThunk,
} from "../store/slices/customersSlice";

/** The customer screens' entire read and write surface. */
export function useCustomers(): CustomersSurface {
  const dispatch = useDispatch<AppDispatch>();
  const report = useMutationReporter();

  /**
   * --------------------------------------------------
   *  Reducers
   * --------------------------------------------------
   */
  const { rows, page, lastPage, total, query, revision, loading, error } = useSelector(
    (state: RootState) => state.customersReducer,
  );

  /**
   * --------------------------------------------------
   *  Methods
   * --------------------------------------------------
   */
  const setQuery = useCallback(
    (patch: Partial<CustomersQuery>) => void dispatch(setCustomersQuery(patch)),
    [dispatch],
  );
  const retry = useCallback(() => void dispatch(invalidateCustomers()), [dispatch]);

  /**
   * --------------------------------------------------
   *  Mutations
   * --------------------------------------------------
   */
  useEffect(() => {
    // Aborting the previous request keeps a slow answer from replacing a newer one.
    const request = dispatch(fetchCustomers(query));
    return () => request.abort();
  }, [dispatch, query, revision]);

  const create = useCallback(
    (values: CustomerFormValues) =>
      report(dispatch(createCustomerThunk(values)), "Customer added.", { fieldErrors: true }),
    [dispatch, report],
  );

  const update = useCallback(
    (id: number, values: CustomerFormValues) =>
      report(dispatch(updateCustomerThunk({ id, values })), "Customer updated.", { fieldErrors: true }),
    [dispatch, report],
  );

  const remove = useCallback(
    (id: number) => report(dispatch(deleteCustomerThunk(id)), "Customer deleted."),
    [dispatch, report],
  );

  return { rows, page, lastPage, total, query, loading, error, setQuery, retry, create, update, remove };
}
