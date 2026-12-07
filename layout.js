import { Bricolage_Grotesque, Figtree } from 'next/font/google';
import './globals.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', weight: ['500', '700', '800'] });
const body = Figtree({ subsets: ['latin'], variable: '--font-body' });

export const metadata = {
  title: 'Dentist in Thika | Thika Dental & Aesthetic Clinic',
  description: 'Gentle dental care and aesthetic treatments off Kenyatta Highway, Thika. Rated 4.9 stars. Book on WhatsApp.',
};

const schema = {
  '@context': 'https://schema.org',
  '@type': ['Dentist', 'MedicalClinic'],
  name: 'Thika Dental & Aesthetic Clinic',
  telephone: '+254770601900',
  address: { '@type': 'PostalAddress', streetAddress: 'Off Kenyatta Highway', addressLocality: 'Thika', addressCountry: 'KE' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '13' },
  paymentAccepted: 'Credit card, debit card, M-Pesa, NFC mobile payments',
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '15:00' },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        {children}
      </body>
    </html>
  );
}
