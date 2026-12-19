import { useReducer } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import BookingForm from './BookingForm';
import { fetchAPI, submitAPI } from '../bookingApi';

// Times for today, used when the page first opens.
export function initializeTimes() {
  return fetchAPI(new Date());
}

// Reducer: when the user picks a date, load that date's times.
export function updateTimes(state, action) {
  if (action.type === 'dateChanged' && action.date) {
    return fetchAPI(new Date(`${action.date}T00:00:00`));
  }
  return state;
}

function BookingPage() {
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);
  const navigate = useNavigate();

  const submitForm = (formData) => {
    if (submitAPI(formData)) {
      navigate('/confirmed', { state: formData });
    }
  };

  return (
    <section className="booking" aria-labelledby="booking-title">
      <div className="page-bar">
        <div className="container page-bar-inner">
          <Link to="/" className="back-link" aria-label="Back to home">
            <span aria-hidden="true">←</span>
          </Link>
          <h1 id="booking-title">Reserve a Table</h1>
        </div>
      </div>

      <div className="container booking-body">
        <BookingForm
          availableTimes={availableTimes}
          dispatch={dispatch}
          submitForm={submitForm}
        />
      </div>
    </section>
  );
}

export default BookingPage;
