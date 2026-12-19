import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import BookingForm, { formatTime } from './components/BookingForm';
import { initializeTimes, updateTimes } from './components/BookingPage';
import RatingForm from './components/RatingForm';

describe('Home page', () => {
  test('renders the Little Lemon heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: /little lemon/i })).toBeInTheDocument();
  });

  test('shows lunch dishes first and switches menu tabs', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /greek salad/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /desserts/i }));
    expect(screen.getByRole('heading', { name: /lemon dessert/i })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /greek salad/i })).not.toBeInTheDocument();
  });
});

describe('Booking times', () => {
  test('initializeTimes returns a list of times', () => {
    const times = initializeTimes();
    expect(Array.isArray(times)).toBe(true);
  });

  test('updateTimes returns times for the chosen date', () => {
    const times = updateTimes([], { type: 'dateChanged', date: '2030-05-15' });
    expect(Array.isArray(times)).toBe(true);
    times.forEach((t) => expect(t).toMatch(/^\d{2}:\d{2}$/));
  });

  test('formatTime shows 12-hour time', () => {
    expect(formatTime('19:00')).toBe('7:00 PM');
    expect(formatTime('17:30')).toBe('5:30 PM');
  });
});

describe('Booking form', () => {
  const renderForm = (submitForm = jest.fn()) =>
    render(
      <MemoryRouter>
        <BookingForm availableTimes={['19:00', '20:30']} dispatch={jest.fn()} submitForm={submitForm} />
      </MemoryRouter>
    );

  test('Reserve is disabled until the form is valid', () => {
    renderForm();
    expect(screen.getByRole('button', { name: /reserve/i })).toBeDisabled();
  });

  test('submits when all fields are filled in', () => {
    const submitForm = jest.fn();
    renderForm(submitForm);

    fireEvent.change(screen.getByLabelText(/date/i), { target: { value: '2030-05-15' } });
    fireEvent.change(screen.getByLabelText(/time/i), { target: { value: '19:00' } });
    fireEvent.click(screen.getByLabelText(/4 guests/i));
    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Maya Rahman' } });
    fireEvent.change(screen.getByLabelText(/phone \/ email/i), { target: { value: 'maya@email.com' } });

    const button = screen.getByRole('button', { name: /reserve/i });
    expect(button).toBeEnabled();
    fireEvent.click(button);

    expect(submitForm).toHaveBeenCalledWith({
      date: '2030-05-15',
      time: '19:00',
      guests: '4',
      name: 'Maya Rahman',
      contact: 'maya@email.com',
    });
  });

  test('shows an error for an invalid phone or email', () => {
    renderForm();
    const contact = screen.getByLabelText(/phone \/ email/i);
    fireEvent.change(contact, { target: { value: 'abc' } });
    fireEvent.blur(contact);
    expect(screen.getByText(/valid phone number or email/i)).toBeInTheDocument();
  });
});

describe('Rating form', () => {
  test('submits a star rating with a review', () => {
    const onSubmit = jest.fn();
    render(<RatingForm onSubmit={onSubmit} />);

    fireEvent.click(screen.getByLabelText(/5 stars/i));
    fireEvent.change(screen.getByLabelText(/your name/i), { target: { value: 'Sam' } });
    fireEvent.change(screen.getByLabelText(/your review/i), { target: { value: 'Lovely food and service!' } });
    fireEvent.click(screen.getByRole('button', { name: /submit review/i }));

    expect(onSubmit).toHaveBeenCalledWith({ name: 'Sam', rating: 5, text: 'Lovely food and service!' });
    expect(screen.getByRole('status')).toHaveTextContent(/thank you/i);
  });
});
