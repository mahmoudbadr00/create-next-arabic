import { configureStore } from "@reduxjs/toolkit";

import CustomersStore from "@/features/customers/store/store";

/**
 * The root store. Each feature exports a plain object of reducers that is
 * spread in here, so a slice named `x` is always read at `state.xReducer`.
 *
 * A factory, not a singleton: on the server, one shared store would leak one
 * visitor's data into another's page.
 */
export const makeStore = () =>
  configureStore({
    reducer: {
      ...CustomersStore,
    },
  });
