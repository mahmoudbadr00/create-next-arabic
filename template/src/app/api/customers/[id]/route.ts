import { readCustomer, requestTranslate } from "../../_demo/customerRequest";
import { customersDb } from "../../_demo/customersDb";

interface CustomerParams {
  params: Promise<{ id: string }>;
}

const notFound = (request: Request) =>
  Response.json({ message: requestTranslate(request)("This customer no longer exists.") }, { status: 404 });

export async function PUT(request: Request, { params }: CustomerParams) {
  const id = Number((await params).id);
  const customer = customersDb.find((entry) => entry.id === id);
  if (!customer) return notFound(request);

  const others = customersDb.filter((entry) => entry !== customer);
  const result = await readCustomer(request, others, requestTranslate(request));
  if ("errors" in result) return Response.json(result, { status: 422 });

  Object.assign(customer, result.payload);
  return Response.json({ data: customer });
}

export async function DELETE(request: Request, { params }: CustomerParams) {
  const id = Number((await params).id);
  const index = customersDb.findIndex((entry) => entry.id === id);
  if (index === -1) return notFound(request);

  customersDb.splice(index, 1);
  return Response.json({ data: null });
}
