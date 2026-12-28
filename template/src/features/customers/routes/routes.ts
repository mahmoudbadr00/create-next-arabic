/** Customer endpoints. A URL is never written anywhere else. */
export const customersRoutes = {
  index: "customers",
  create: "customers",
  update: (id: number) => `customers/${id}`,
  delete: (id: number) => `customers/${id}`,
} as const;
