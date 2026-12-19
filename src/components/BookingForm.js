import { useState } from 'react';

const partySizes = ['1', '2', '3', '4', '5', '6+'];

function todayString() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
}

// "19:00" -> "7:00 PM"
export function formatTime(time) {
  const [h, m] = time.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, '0')} ${suffix}`;
}

function isValidContact(value) {
  const v = value.trim();
  const isEmail = /^\S+@\S+\.\S+$/.test(v);
  const isPhone = /^\+?[\d\s()-]{7,}$/.test(v) && v.replace(/\D/g, '').length >= 7;
  return isEmail || isPhone;
}

function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [form, setForm] = useState({ date: '', time: '', guests: '2', name: '', contact: '' });
  const [touched, setTouched] = useState({});

  const errors = {};
  if (!form.date) errors.date = 'Please choose a date.';
  else if (form.date < todayString()) errors.date = 'Please choose today or a future date.';
  if (!form.time) errors.time = 'Please choose a time.';
  if (!form.name.trim()) errors.name = 'Please enter your full name.';
  if (!isValidContact(form.contact)) errors.contact = 'Please enter a valid phone number or email.';

  const isValid = Object.keys(errors).length === 0;
  const showError = (field) => touched[field] && errors[field];

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'date') {
      // A new date has new times, so the old time choice is cleared.
      setForm({ ...form, date: value, time: '' });
      dispatch({ type: 'dateChanged', date: value });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleBlur = (e) => setTouched({ ...touched, [e.target.name]: true });

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ date: true, time: true, name: true, contact: true });
    if (isValid) submitForm(form);
  };

  const noTimes = form.date && availableTimes.length === 0;

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="res-date">Date</label>
        <input
          id="res-date"
          name="date"
          type="date"
          min={todayString()}
          value={form.date}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          aria-invalid={Boolean(showError('date'))}
          aria-describedby="res-date-error"
        />
        <p id="res-date-error" className="error" role="alert">{showError('date')}</p>
      </div>

      <div className="field">
        <label htmlFor="res-time">Time</label>
        <select
          id="res-time"
          name="time"
          value={form.time}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          aria-invalid={Boolean(showError('time') || noTimes)}
          aria-describedby="res-time-error"
        >
          <option value="">Select a time</option>
          {availableTimes.map((time) => (
            <option key={time} value={time}>{formatTime(time)}</option>
          ))}
        </select>
        <p id="res-time-error" className="error" role="alert">
          {noTimes ? 'No tables are free on this date. Please choose another day.' : showError('time')}
        </p>
      </div>

      <fieldset className="field party-size">
        <legend>Party size</legend>
        <div className="party-options">
          {partySizes.map((size) => (
            <label key={size} className={form.guests === size ? 'party-option selected' : 'party-option'}>
              <input
                type="radio"
                name="guests"
                value={size}
                checked={form.guests === size}
                onChange={handleChange}
              />
              <span aria-hidden="true">{size}</span>
              <span className="visually-hidden">
                {size === '6+' ? '6 or more guests' : `${size} ${size === '1' ? 'guest' : 'guests'}`}
              </span>
            </label>
          ))}
        </div>
        {form.guests === '6+' && (
          <p className="hint">For groups larger than 6, we'll contact you to confirm the details.</p>
        )}
      </fieldset>

      <div className="field">
        <label htmlFor="res-name">Full name</label>
        <input
          id="res-name"
          name="name"
          type="text"
          placeholder="Maya Rahman"
          value={form.name}
          onChange={handleChange}
          onBlur={handleBlur}
          autoComplete="name"
          required
          aria-invalid={Boolean(showError('name'))}
          aria-describedby="res-name-error"
        />
        <p id="res-name-error" className="error" role="alert">{showError('name')}</p>
      </div>

      <div className="field">
        <label htmlFor="res-contact">Phone / Email</label>
        <input
          id="res-contact"
          name="contact"
          type="text"
          inputMode="email"
          placeholder="maya@email.com"
          value={form.contact}
          onChange={handleChange}
          onBlur={handleBlur}
          autoComplete="email"
          required
          aria-invalid={Boolean(showError('contact'))}
          aria-describedby="res-contact-error"
        />
        <p id="res-contact-error" className="error" role="alert">{showError('contact')}</p>
      </div>

      <button type="submit" className="button submit-button" disabled={!isValid}>
        Reserve
      </button>
    </form>
  );
}

export default BookingForm;
