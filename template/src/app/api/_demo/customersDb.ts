import type { CustomerDto } from "@/features/customers/interfaces/CustomerApi";

/**
 * The demo backend's memory. It lives until the server restarts, and each
 * serverless instance has its own. Delete `src/app/api` once you have a real
 * backend.
 */

const names = [
  "أحمد السيد",
  "فاطمة الزهراني",
  "خالد العتيبي",
  "مريم حسن",
  "يوسف منصور",
  "نورة الكواري",
  "عمر عبد الله",
  "سارة إبراهيم",
  "هدى سالم",
  "طارق فؤاد",
  "ليلى حمدان",
  "ماجد البلوشي",
];

const createSeed = (): CustomerDto[] =>
  Array.from({ length: 27 }, (_, index) => ({
    id: index + 1,
    full_name: `${names[index % names.length]}${index < names.length ? "" : ` ${Math.floor(index / names.length) + 1}`}`,
    phone: `+2010000000${String(index + 1).padStart(2, "0")}`,
    email: index % 4 === 0 ? null : `customer${index + 1}@example.com`,
    status: index % 5 === 0 ? "blocked" : "active",
    created_at: new Date(Date.UTC(2026, index % 12, 1 + index)).toISOString(),
  }));

// On `globalThis`, because hot reloading evaluates this module again.
const memory = globalThis as typeof globalThis & { demoCustomers?: CustomerDto[] };

export const customersDb = (memory.demoCustomers ??= createSeed());
