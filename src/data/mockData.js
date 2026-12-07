export const BUSES = [
  {
    id: 1,
    name: 'KPN Travels',
    type: 'AC Sleeper (2+1)',
    depart: '10:30 PM',
    arrive: '06:15 AM',
    duration: '7h 45m',
    price: 1050,
    seats: 12,
    rating: '4.6',
    amen: 'Live tracking · Water bottle',
    isAc: true,
    isSleeper: true,
    isSemiSleeper: false,
    liveTracking: true,
    womenFriendly: true,
    freeCancellation: true,
    departHour: 22,
  },
  {
    id: 2,
    name: 'IntrCity SmartBus',
    type: 'AC Sleeper',
    depart: '09:50 PM',
    arrive: '05:40 AM',
    duration: '7h 50m',
    price: 1199,
    seats: 8,
    rating: '4.7',
    amen: 'Live tracking · Charging point',
    isAc: true,
    isSleeper: true,
    isSemiSleeper: false,
    liveTracking: true,
    womenFriendly: true,
    freeCancellation: false,
    departHour: 21,
  },
  {
    id: 3,
    name: 'Yolo Bus',
    type: 'AC Semi-Sleeper',
    depart: '11:15 PM',
    arrive: '07:20 AM',
    duration: '8h 05m',
    price: 899,
    seats: 17,
    rating: '4.4',
    amen: 'Charging point · CCTV',
    isAc: true,
    isSleeper: false,
    isSemiSleeper: true,
    liveTracking: false,
    womenFriendly: false,
    freeCancellation: true,
    departHour: 23,
  },
  {
    id: 4,
    name: 'Orange Tours',
    type: 'AC Sleeper (2+1)',
    depart: '10:00 PM',
    arrive: '06:00 AM',
    duration: '8h 00m',
    price: 999,
    seats: 5,
    rating: '4.5',
    amen: 'Live tracking · Blanket',
    isAc: true,
    isSleeper: true,
    isSemiSleeper: false,
    liveTracking: true,
    womenFriendly: false,
    freeCancellation: false,
    departHour: 22,
  },
];

export const POPULAR_ROUTES = [
  { from: 'Chennai', to: 'Bengaluru', meta: 'From ₹599 · 6h 30m' },
  { from: 'Chennai', to: 'Coimbatore', meta: 'From ₹699 · 8h 15m' },
  { from: 'Bengaluru', to: 'Hyderabad', meta: 'From ₹799 · 9h 00m' },
  { from: 'Chennai', to: 'Madurai', meta: 'From ₹549 · 7h 45m' },
];

export const BOARDING_STOPS = [
  {
    name: 'Koyambedu CMBT',
    time: '10:30 PM',
    lat: 13.0694,
    lon: 80.2042,
    detail: 'Near CMBT metro entrance',
  },
  {
    name: 'Porur Toll',
    time: '11:05 PM',
    lat: 13.0358,
    lon: 80.1562,
    detail: 'Porur junction service road',
  },
  {
    name: 'Poonamallee',
    time: '11:25 PM',
    lat: 13.0481,
    lon: 80.0955,
    detail: 'Highway bus bay',
  },
];

export const DROP_POINTS = [
  'Majestic Bus Stand · 06:30 AM',
  'Silk Board · 06:50 AM',
  'Electronic City · 07:05 AM',
];

export const BOOKED_SEATS = [2, 6, 11, 15, 19, 22];
export const LOCKED_SEATS = [4, 13];
export const WOMEN_SEATS = [3, 7, 12, 16, 20];
export const CONVENIENCE_FEE = 35;

export const SUPPORT_EMAIL =
  import.meta.env.VITE_SUPPORT_EMAIL || 'anbarasan3232l@gmail.com';
export const SUPPORT_FORM_ENDPOINT =
  import.meta.env.VITE_SUPPORT_FORM_ENDPOINT ||
  'https://formsubmit.co/ajax/anbarasan3232l@gmail.com';

export const OFFERS = [
  {
    code: 'FIRSTTRIP',
    label: 'NEW USERS',
    title: '₹250 OFF',
    description: 'Use FIRSTTRIP',
    icon: '✦',
    type: 'flat',
    value: 250,
  },
  {
    code: 'WEEKEND10',
    label: 'WEEKEND TRAVEL',
    title: '10% OFF',
    description: 'Use WEEKEND10',
    icon: '☀',
    type: 'percent',
    value: 10,
  },
  {
    code: 'UPI75',
    label: 'UPI PAYMENTS',
    title: 'Extra ₹75 OFF',
    description: 'Use UPI75',
    icon: '◈',
    type: 'flat',
    value: 75,
  },
];


