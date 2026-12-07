import OpenStatus from './components/OpenStatus';
import BookingForm from './components/BookingForm';
import { CLINIC, HOURS, wa } from './lib/clinic';

const GROUPS = [
  {
    title: 'General and restorative dentistry',
    tone: 'plain',
    items: [
      { name: 'General dentistry', text: 'Routine check-ups, professional teeth cleaning (scaling and polishing), tooth-colored fillings and painless extractions.' },
      { name: 'Restorative and specialist care', text: 'Root canal therapy, crowns and bridges, dentures, and emergency toothache relief.' },
    ],
  },
  {
    title: 'Cosmetic and aesthetic care',
    tone: 'mint',
    items: [
      { name: 'Cosmetic dentistry', text: 'Professional teeth whitening, dental veneers and smile makeovers.' },
      { name: 'Aesthetic clinic treatments', text: 'Facial rejuvenation, skin care consultations and non-surgical aesthetic enhancements.' },
    ],
  },
];

const REVIEWS = [
  { q: 'The team is very professional, attentive and they explain everything clearly, which made me comfortable throughout.', d: 'April 2026' },
  { q: 'The best professional doctor for dental and aesthetic clinic center in Thika town, thanks doctor.', d: 'November 2026' },
];

export default function Home() {
  return (
    <>
      <a className="callbar" href={CLINIC.tel}>Tap to call {CLINIC.display}</a>
      <header className="header">
        <a className="brand" href="#top" aria-label={CLINIC.name}>
          <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="12" fill="#0F766E" /><path d="M9 20c4 9 18 9 22 0" fill="none" stroke="#CCFBF1" strokeWidth="3.5" strokeLinecap="round" /></svg>
          <span>Thika Dental<small>and Aesthetic Clinic</small></span>
        </a>
        <nav aria-label="Main">
          <a href="#services">Services</a><a href="#reviews">Reviews</a><a href="#book">Book</a><a href="#visit">Visit</a>
        </nav>
        <a className="btn btn-ghost hide-sm" href={CLINIC.tel}>Call {CLINIC.display}</a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <OpenStatus />
            <h1>Modern dental and aesthetic care in the heart of Thika</h1>
            <p className="lead">Gentle, professional dental treatments and aesthetic procedures off Kenyatta Highway. Rated 4.9 stars by our patients.</p>
            <div className="cta-row">
              <a className="btn btn-primary" href={wa()} target="_blank" rel="noopener noreferrer">Book via WhatsApp</a>
              <a className="btn btn-ghost" href={CLINIC.tel}>Call {CLINIC.display}</a>
            </div>
            <ul className="pills">
              <li>Walk-ins accommodated</li><li>Cards and M-Pesa accepted</li><li>Off Kenyatta Highway</li>
            </ul>
          </div>
          <div className="hero-art" aria-hidden="true">
            <svg viewBox="0 0 400 400" className="smile">
              <circle cx="200" cy="200" r="150" fill="#115e59" />
              <circle cx="200" cy="200" r="104" fill="#0F766E" />
              <path className="arc" pathLength="1" d="M92 210c26 76 190 76 216 0" fill="none" stroke="#CCFBF1" strokeWidth="18" strokeLinecap="round" />
              <circle cx="150" cy="150" r="13" fill="#CCFBF1" /><circle cx="250" cy="150" r="13" fill="#CCFBF1" />
            </svg>
            <div className="rating-card">
              <strong>4.9</strong>
              <span><b>★★★★★</b>13 verified Google reviews</span>
            </div>
          </div>
        </section>

        <section id="services" className="section">
          <h2>Everything for your smile and skin, under one roof</h2>
          <div className="groups">
            {GROUPS.map((g) => (
              <div key={g.title} className={`group ${g.tone}`}>
                <h3>{g.title}</h3>
                {g.items.map((i) => (
                  <article key={i.name} className="svc">
                    <h4>{i.name}</h4>
                    <p>{i.text}</p>
                    <a href={wa(`Hello, I'd like to book: ${i.name}.`)} target="_blank" rel="noopener noreferrer">Book this service</a>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section id="reviews" className="reviews">
          <div className="section">
            <h2>Patients feel at ease here</h2>
            <p className="lead light">4.9 out of 5 stars from 13 verified Google reviews.</p>
            <div className="quotes">
              {REVIEWS.map((r) => (
                <figure key={r.d}>
                  <blockquote>“{r.q}”</blockquote>
                  <figcaption>Verified Google patient review, {r.d}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="book" className="section book">
          <div>
            <h2>Request an appointment</h2>
            <p className="lead">Fill in the details and your request opens in WhatsApp, ready to send to the clinic.</p>
            <ul className="pills stack">
              <li>Appointments recommended</li><li>Card and mobile payments accepted</li><li>Convenient off Kenyatta Hwy location</li>
            </ul>
          </div>
          <BookingForm />
        </section>

        <section id="visit" className="section visit">
          <div>
            <h2>Visit the clinic</h2>
            <p className="lead">{CLINIC.address}. A patient restroom is available.</p>
            <dl className="hours">
              {HOURS.map((h) => (<div key={h.days}><dt>{h.days}</dt><dd>{h.time}</dd></div>))}
            </dl>
            <a className="btn btn-primary" href={CLINIC.tel}>Call {CLINIC.display}</a>
          </div>
          <iframe title="Map of Thika Dental & Aesthetic Clinic" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Kenyatta+Highway+Thika+Kenya&output=embed" />
        </section>
      </main>

      <footer className="footer">
        <p><b>{CLINIC.name}</b> · {CLINIC.address}</p>
        <p>WhatsApp and calls: {CLINIC.display}</p>
        <p className="small">Information on this site is general. For medical advice or diagnosis, consult a professional.</p>
      </footer>
      <a className="fab" href={wa()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.1c-.2.6-1.2 1.1-1.7 1.2-.4.1-1 .1-1.6-.1-2.8-1.1-4.6-3.9-4.8-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.300c.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.8 1.900c.1.200.1.400 0 .5l-.4.600c-.1.200-.3.300-.1.600.2.300.8 1.300 1.700 2 1.100 1 2 1.300 2.300 1.400.3.100.4.100.6-.1l.8-1c.2-.2.400-.2.600-.1l1.800.9c.2.100.4.200.4.300.1.200.1.700-.1 1.300Z" /></svg>
      </a>
    </>
  );
}
