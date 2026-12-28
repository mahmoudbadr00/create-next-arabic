/** A failed request, ready for the UI. */
export interface MutationFailure {
  /** The backend's own words, or null when it had none fit to show. */
  message: string | null;
  /** Validation messages keyed by the backend's field names. */
  errors?: Record<string, string[]>;
}
