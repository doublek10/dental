'use client';
import { useEffect, useState } from 'react';

const SCHEDULE = { Mon: [480, 1080], Tue: [480, 1080], Wed: [480, 1080], Thu: [480, 1080], Fri: [480, 1080], Sat: [540, 900] };

function getStatus() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Nairobi', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false,
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  const mins = (Number(get('hour')) % 24) * 60 + Number(get('minute'));
  const slot = SCHEDULE[get('weekday')];
  if (slot && mins >= slot[0] && mins < slot[1]) {
    return { open: true, text: `Open now, until ${slot[1] === 1080 ? '6:00 PM' : '3:00 PM'}` };
  }
  return { open: false, text: 'Closed now. Message us and we reply when we open.' };
}

export default function OpenStatus() {
  const [s, setS] = useState(null);
  useEffect(() => {
    setS(getStatus());
    const id = setInterval(() => setS(getStatus()), 60000);
    return () => clearInterval(id);
  }, []);
  return (
    <p className="status" aria-live="polite">
      <span className={`dot ${s?.open ? 'on' : ''}`} aria-hidden="true" />
      {s ? s.text : 'Mon–Fri 8 AM–6 PM · Sat 9 AM–3 PM'}
    </p>
  );
}
