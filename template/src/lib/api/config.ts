/** Without `NEXT_PUBLIC_API_URL` the app talks to the demo backend in `src/app/api`. */
export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? "/api").replace(/\/$/, "");
