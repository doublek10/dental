'use client';
import { useState } from 'react';
import { SERVICES, wa } from '../lib/clinic';

export default function BookingForm() {
  const [sent, setSent] = useState(false);
  function onSubmit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const lines = [
      'Hello Thika Dental & Aesthetic Clinic, I would like to request an appointment.',
      `Name: ${f.name}`,
      `Phone: ${f.phone}`,
      `Service: ${f.service}`,
      f.date || f.time ? `Preferred time: ${[f.date, f.time].filter(Boolean).join(' at ')}` : '',
      f.notes ? `Notes: ${f.notes}` : '',
    ].filter(Boolean);
    window.open(wa(lines.join('\n')), '_blank', 'noopener');
    setSent(true);
  }
  return (
    <form className="form" onSubmit={onSubmit}>
      <label>Full name<input name="name" required autoComplete="name" /></label>
      <label>Phone number (WhatsApp)<input name="phone" type="tel" required autoComplete="tel" placeholder="07xx xxx xxx" /></label>
      <label className="wide">Service needed
        <select name="service" required defaultValue="">
          <option value="" disabled>Choose a service</option>
          {SERVICES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label>Preferred date<input name="date" type="date" /></label>
      <label>Preferred time<input name="time" type="time" min="08:00" max="18:00" /></label>
      <label className="wide">Notes (optional)<textarea name="notes" rows="3" /></label>
      <button className="btn btn-primary wide" type="submit">Send request on WhatsApp</button>
      <p className="wide note" role="status">
        {sent ? 'WhatsApp is open with your request. Press send there to finish.' : 'Appointments recommended. Walk-ins are accommodated.'}
      </p>
    </form>
  );
}
