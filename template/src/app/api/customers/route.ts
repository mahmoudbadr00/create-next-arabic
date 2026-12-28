import { normalizeSearch } from "@/utils/normalizeSearch";
import { readCustomer, requestTranslate } from "../_demo/customerRequest";
import { customersDb } from "../_demo/customersDb";

const PER_PAGE = 10;

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const search = normalizeSearch(params.get("search") ?? "");
  const status = params.get("status");

  const matching = customersDb.filter(
    (customer) =>
      (!status || customer.status === status) &&
      (normalizeSearch(customer.full_name).includes(search) || customer.phone.includes(search)),
  );
  const page = Math.max(1, Math.trunc(Number(params.get("page"))) || 1);

  return Response.json({
    data: {
      data: matching.slice((page - 1) * PER_PAGE, page * PER_PAGE),
      current_page: page,
      last_page: Math.max(1, Math.ceil(matching.length / PER_PAGE)),
      per_page: PER_PAGE,
      total: matching.length,
    },
  });
}

export async function POST(request: Request) {
  const result = await readCustomer(request, customersDb, requestTranslate(request));
  if ("errors" in result) return Response.json(result, { status: 422 });

  const customer = {
    id: Math.max(0, ...customersDb.map(({ id }) => id)) + 1,
    ...result.payload,
    created_at: new Date().toISOString(),
  };
  customersDb.unshift(customer);
  return Response.json({ data: customer }, { status: 201 });
}
