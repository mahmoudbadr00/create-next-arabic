import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Toaster } from "react-hot-toast";

import I18nProvider from "@/context/I18nProvider";
import en from "@/messages/en";
import StoreProvider from "@/store/StoreProvider";
import CustomersScreen from "../components/CustomersScreen";

/** The whole slice, from the click to the request. Only the network is replaced. */

const customer = {
  id: 7,
  full_name: "Sara Mahmoud",
  phone: "+201001234567",
  email: null,
  status: "active",
  created_at: "2026-03-09T00:00:00Z",
};

const respond = (status: number, body: unknown) =>
  Promise.resolve({ ok: status < 400, status, text: async () => JSON.stringify(body) } as Response);

const page = (rows: unknown[], lastPage = 1) =>
  respond(200, { data: { data: rows, current_page: 1, last_page: lastPage, per_page: 10, total: rows.length } });

const request = jest.fn<Promise<Response>, [string, RequestInit]>();
const methods = () => request.mock.calls.map(([, init]) => init.method);

const setup = () => {
  render(
    <StoreProvider>
      <I18nProvider locale="en" messages={en}>
        <CustomersScreen />
        <Toaster />
      </I18nProvider>
    </StoreProvider>,
  );
  return userEvent.setup();
};

beforeEach(() => {
  request.mockReset();
  request.mockImplementation(() => page([customer]));
  global.fetch = request as unknown as typeof fetch;
  window.matchMedia ??= (() => ({ matches: false, addEventListener() {}, removeEventListener() {} })) as never;
});

it("lists customers and searches once typing stops", async () => {
  const user = setup();
  expect(screen.getByText("Loading…")).toBeInTheDocument();
  expect(await screen.findByText("Sara Mahmoud")).toBeInTheDocument();

  await user.type(screen.getByRole("searchbox"), "sara");
  await waitFor(() => expect(request).toHaveBeenCalledTimes(2));
  expect(request.mock.calls[1]![0]).toBe("/api/customers?page=1&search=sara");
});

it("tells an empty list from an empty search", async () => {
  request.mockImplementation(() => page([]));
  const user = setup();
  expect(await screen.findByText("No customers yet.")).toBeInTheDocument();
  await user.selectOptions(screen.getByRole("combobox", { name: "Status" }), "blocked");
  expect(await screen.findByText("No customers match.")).toBeInTheDocument();
});

it("shows an error instead of rows, and recovers", async () => {
  request.mockImplementationOnce(() => Promise.reject(new TypeError("Failed to fetch")));
  const user = setup();
  expect(await screen.findByRole("alert")).toHaveTextContent("Something went wrong");
  await user.click(screen.getByRole("button", { name: "Try again" }));
  expect(await screen.findByText("Sara Mahmoud")).toBeInTheDocument();
});

it("stops an invalid form before the network and focuses the first problem", async () => {
  const user = setup();
  await screen.findByText("Sara Mahmoud");
  await user.click(screen.getByRole("button", { name: "Add customer" }));
  await user.click(screen.getByRole("button", { name: "Save" }));

  expect(await screen.findAllByText("This field is required.")).toHaveLength(2);
  await waitFor(() => expect(screen.getByLabelText(/Customer name/)).toHaveFocus());
  expect(methods()).toEqual(["GET"]);
});

it("puts a server message under its field, then saves and refetches", async () => {
  const user = setup();
  await screen.findByText("Sara Mahmoud");
  await user.click(screen.getByRole("button", { name: "Edit Sara Mahmoud" }));

  request.mockImplementationOnce(() => respond(422, { errors: { phone: ["Already taken"] } }));
  await user.click(screen.getByRole("button", { name: "Save" }));
  const phone = screen.getByLabelText(/Phone/);
  await waitFor(() => expect(phone).toHaveAccessibleDescription("Already taken"));
  await waitFor(() => expect(phone).toHaveFocus());

  await user.clear(phone);
  await user.type(phone, "٠١١١٢٣٤٥٦٧٨");
  await user.click(screen.getByRole("button", { name: "Save" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());

  expect(await screen.findByText("Customer updated.")).toBeInTheDocument();
  await waitFor(() => expect(methods()).toEqual(["GET", "PUT", "PUT", "GET"]));
  expect(JSON.parse(String(request.mock.calls[2]![1].body))).toMatchObject({ phone: "01112345678" });
});

it("keeps the delete dialog open when the server refuses", async () => {
  const user = setup();
  await screen.findByText("Sara Mahmoud");
  await user.click(screen.getByRole("button", { name: "Delete Sara Mahmoud" }));

  request.mockImplementationOnce(() => respond(409, { message: "This customer has open orders." }));
  const dialog = screen.getByRole("dialog");
  await user.click(within(dialog).getByRole("button", { name: "Delete" }));
  expect(await screen.findByText("This customer has open orders.")).toBeInTheDocument();
  expect(dialog).toBeInTheDocument();
});
