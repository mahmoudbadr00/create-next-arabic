import { notFound } from "next/navigation";

/** Sends unknown paths to the localised not-found page instead of Next's own. */
export default function UnknownPage() {
  notFound();
}
