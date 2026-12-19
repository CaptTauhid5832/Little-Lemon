import { Link, useLocation } from 'react-router-dom';
import { formatTime } from './BookingForm';

function formatDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatParty(guests) {
  if (guests === '6+') return '6+ people';
  return guests === '1' ? '1 person' : `${guests} people`;
}

function ConfirmedBooking() {
  const { state: booking } = useLocation();

  return (
    <section className="confirmed" aria-labelledby="confirmed-title">
      <div className="confirmed-inner">
        <div className="check-circle" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="44" height="44">
            <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" />
          </svg>
        </div>

        <h1 id="confirmed-title">Table Reserved!</h1>
        <p className="confirmed-subtitle">We've saved your spot. See you soon.</p>

        {booking && (
          <dl className="summary-card">
            <div>
              <dt>Date</dt>
              <dd>{formatDate(booking.date)}</dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>{formatTime(booking.time)}</dd>
            </div>
            <div>
              <dt>Party</dt>
              <dd>{formatParty(booking.guests)}</dd>
            </div>
            <div>
              <dt>Name</dt>
              <dd>{booking.name}</dd>
            </div>
          </dl>
        )}

        <Link to="/" className="button submit-button done-button">
          Done
        </Link>
      </div>
    </section>
  );
}

export default ConfirmedBooking;
