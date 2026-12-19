import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "./components/BookingForm";
const times = ["17:00", "18:00"];

function setup() {
  const dispatch = jest.fn();
  const submitForm = jest.fn();
  render(<BookingForm availableTimes={times} dispatch={dispatch} submitForm={submitForm} />);
  return { dispatch, submitForm };
}

/* ---------- Step 1: HTML5 validation attributes ---------- */

test("date input has the right HTML5 attributes", () => {
  setup();
  const date = screen.getByLabelText("Date");
  expect(date).toHaveAttribute("type", "date");
  expect(date).toBeRequired();
  expect(date).toHaveAttribute("min");
});

test("time select is required", () => {
  setup();
  expect(screen.getByLabelText("Time")).toBeRequired();
});

test("name input is required text", () => {
  setup();
  const name = screen.getByLabelText("Full name");
  expect(name).toHaveAttribute("type", "text");
  expect(name).toBeRequired();
});

test("contact input is required", () => {
  setup();
  expect(screen.getByLabelText("Phone / Email")).toBeRequired();
});

test("party size radios are shown with 2 selected by default", () => {
  setup();
  expect(screen.getByRole("radio", { name: "2 guests" })).toBeChecked();
});

/* ---------- Step 2: JavaScript validation (invalid states) ---------- */

test("shows error for a past date", () => {
  setup();
  const date = screen.getByLabelText("Date");
  fireEvent.change(date, { target: { value: "2000-01-01" } });
  fireEvent.blur(date);
  expect(screen.getByText("Please choose today or a future date.")).toBeInTheDocument();
});

test("shows error when name is empty", () => {
  setup();
  fireEvent.blur(screen.getByLabelText("Full name"));
  expect(screen.getByText("Please enter your full name.")).toBeInTheDocument();
});

test("shows error for invalid phone or email", () => {
  setup();
  const contact = screen.getByLabelText("Phone / Email");
  fireEvent.change(contact, { target: { value: "abc" } });
  fireEvent.blur(contact);
  expect(screen.getByText("Please enter a valid phone number or email.")).toBeInTheDocument();
});

test("submit button is disabled when the form is empty", () => {
  setup();
  expect(screen.getByRole("button", { name: "Reserve" })).toBeDisabled();
});

/* ---------- Step 2: JavaScript validation (valid state) ---------- */

test("valid form enables the button and submits the data", () => {
  const { submitForm, dispatch } = setup();

  fireEvent.change(screen.getByLabelText("Date"), { target: { value: "2099-01-01" } });
  fireEvent.change(screen.getByLabelText("Time"), { target: { value: "17:00" } });
  fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Maya Rahman" } });
  fireEvent.change(screen.getByLabelText("Phone / Email"), { target: { value: "maya@email.com" } });

  expect(dispatch).toHaveBeenCalledWith({ type: "dateChanged", date: "2099-01-01" });

  const button = screen.getByRole("button", { name: "Reserve" });
  expect(button).toBeEnabled();

  fireEvent.click(button);
  expect(submitForm).toHaveBeenCalledWith({
    date: "2099-01-01",
    time: "17:00",
    guests: "2",
    name: "Maya Rahman",
    contact: "maya@email.com",
  });
});

test("no error messages show for valid input", () => {
  setup();
  const contact = screen.getByLabelText("Phone / Email");
  fireEvent.change(contact, { target: { value: "maya@email.com" } });
  fireEvent.blur(contact);
  expect(screen.queryByText("Please enter a valid phone number or email.")).not.toBeInTheDocument();
});