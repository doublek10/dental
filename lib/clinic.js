export const CLINIC = {
  name: 'Thika Dental & Aesthetic Clinic',
  display: '0770 601 900',
  tel: 'tel:+254770601900',
  wa: '254770601900',
  address: 'Off Kenyatta Highway, Thika, Kenya',
};
export const wa = (text = "Hello, I'd like to book an appointment.") =>
  `https://wa.me/${CLINIC.wa}?text=${encodeURIComponent(text)}`;
export const HOURS = [
  { days: 'Monday – Friday', time: '8:00 AM – 6:00 PM' },
  { days: 'Saturday', time: '9:00 AM – 3:00 PM' },
  { days: 'Sunday', time: 'Closed' },
];
export const SERVICES = [
  'Routine check-up',
  'Teeth cleaning (scaling & polishing)',
  'Tooth-colored filling',
  'Tooth extraction',
  'Root canal therapy',
  'Crown or bridge',
  'Dentures',
  'Emergency toothache relief',
  'Teeth whitening',
  'Dental veneers',
  'Smile makeover',
  'Facial rejuvenation',
  'Skin care consultation',
  'Non-surgical aesthetic treatment',
];
