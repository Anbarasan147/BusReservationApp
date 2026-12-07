import { useCallback, useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Toast from './components/Toast';
import HomePage from './pages/HomePage';
import ResultsPage from './pages/ResultsPage';
import SeatsPage from './pages/SeatsPage';
import BoardingPage from './pages/BoardingPage';
import PassengerPage from './pages/PassengerPage';
import PaymentPage from './pages/PaymentPage';
import ConfirmedPage from './pages/ConfirmedPage';
import ManagePage from './pages/ManagePage';
import OffersPage from './pages/OffersPage';
import SupportPage from './pages/SupportPage';
import LoginPage from './pages/LoginPage';
import OperatorPage from './pages/OperatorPage';
import {
  BOARDING_STOPS,
  BUSES,
  CONVENIENCE_FEE,
  DROP_POINTS,
} from './data/mockData';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [searchParams, setSearchParams] = useState({
    from: 'Chennai',
    to: 'Bengaluru',
    date: new Date().toISOString().slice(0, 10),
    pax: '1 Passenger',
  });
  const [selectedBus, setSelectedBus] = useState(BUSES[0]);
  const [currentDeck, setCurrentDeck] = useState('lower');
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedStopIndex, setSelectedStopIndex] = useState(0);
  const [dropPoint, setDropPoint] = useState(DROP_POINTS[0]);
  const [passenger, setPassenger] = useState({
    name: '',
    age: '',
    gender: '',
    phone: '',
    email: '',
  });
  const [appliedOffer, setAppliedOffer] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('tripora_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 3200);
  }, []);

  useEffect(() => {
    return () => clearTimeout(toastTimerRef.current);
  }, []);

  const navigate = useCallback((page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSearchChange = (field, value) => {
    setSearchParams((prev) => ({ ...prev, [field]: value }));
  };

  const handleSelectRoute = (from, to) => {
    setSearchParams((prev) => ({ ...prev, from, to }));
    navigate('results');
  };

  const handleChooseBus = (bus) => {
    setSelectedBus(bus);
    setSelectedSeats([]);
    setCurrentDeck('lower');
    navigate('seats');
  };

  const handleChangeDeck = (deck) => {
    setCurrentDeck(deck);
    setSelectedSeats([]);
  };

  const handleToggleSeat = (seatNum) => {
    setSelectedSeats((prev) =>
      prev.includes(seatNum)
        ? prev.filter((s) => s !== seatNum)
        : [...prev, seatNum]
    );
  };

  const handleContinueFromSeats = () => {
    if (!selectedSeats.length) {
      showToast('Please select at least one seat.');
      return;
    }
    navigate('boarding');
  };

  const handleValidatePassenger = () => {
    if (
      !passenger.name.trim() ||
      !passenger.phone.trim() ||
      !passenger.gender
    ) {
      showToast('Please complete name, mobile and gender.');
      return;
    }
    navigate('payment');
  };

  const handleSelectOffer = (offer) => {
    setAppliedOffer(offer);
    showToast(`Offer ${offer.code} applied! Choose a bus to book.`);
    navigate('results');
  };

  const handleConfirmBooking = async () => {
    const payload = {
      tripId: selectedBus?.id || 1,
      routeLabel,
      seatCodes: seatLabel || 'L1',
      boardingStop: BOARDING_STOPS[selectedStopIndex]?.name || 'Koyambedu CMBT',
      dropPoint,
      passengerName: passenger.name.trim() || 'Demo traveller',
      passengerAge: passenger.age ? Number(passenger.age) : null,
      passengerGender: passenger.gender,
      passengerPhone: passenger.phone.trim(),
      passengerEmail: passenger.email.trim(),
      promoCode: appliedOffer?.code || null,
      discountAmount,
      totalAmount,
    };

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const saved = await res.json();
        setConfirmedBooking(saved);
      }
    } catch {
      // Fallback if backend is offline
    }
    navigate('confirmed');
  };

  const routeLabel = `${searchParams.from || 'Chennai'} → ${
    searchParams.to || 'Bengaluru'
  }`;
  const prefix = currentDeck === 'lower' ? 'L' : 'U';
  const seatLabel = selectedSeats.map((s) => `${prefix}${s}`).join(', ');
  const fare = selectedBus ? selectedBus.price : 1050;
  const baseFare = selectedSeats.length * fare;
  const fee = selectedSeats.length ? CONVENIENCE_FEE : 0;
  const rawDiscount =
    appliedOffer && baseFare > 0
      ? appliedOffer.type === 'percent'
        ? Math.round((baseFare * appliedOffer.value) / 100)
        : appliedOffer.value
      : 0;
  const discountAmount = Math.min(rawDiscount, baseFare);
  const totalAmount = Math.max(0, baseFare + fee - discountAmount);

  return (
    <>
      <Header currentPage={currentPage} user={user} onNavigate={navigate} />

      <main>
        {currentPage === 'home' && (
          <HomePage
            searchParams={searchParams}
            onChangeSearch={handleSearchChange}
            onSearch={() => navigate('results')}
            onSelectRoute={handleSelectRoute}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'results' && (
          <ResultsPage
            searchParams={searchParams}
            appliedOffer={appliedOffer}
            onClearOffer={() => setAppliedOffer(null)}
            onModifySearch={() => navigate('home')}
            onChooseBus={handleChooseBus}
          />
        )}

        {currentPage === 'seats' && (
          <SeatsPage
            bus={selectedBus}
            currentDeck={currentDeck}
            selectedSeats={selectedSeats}
            appliedOffer={appliedOffer}
            discountAmount={discountAmount}
            onChangeDeck={handleChangeDeck}
            onToggleSeat={handleToggleSeat}
            onBack={() => navigate('results')}
            onContinue={handleContinueFromSeats}
          />
        )}

        {currentPage === 'boarding' && (
          <BoardingPage
            selectedStopIndex={selectedStopIndex}
            dropPoint={dropPoint}
            onSelectStop={setSelectedStopIndex}
            onChangeDropPoint={setDropPoint}
            onBack={() => navigate('seats')}
            onContinue={() => navigate('passenger')}
          />
        )}

        {currentPage === 'passenger' && (
          <PassengerPage
            passenger={passenger}
            onChangePassenger={(field, value) =>
              setPassenger((prev) => ({ ...prev, [field]: value }))
            }
            routeLabel={routeLabel}
            seatLabel={seatLabel}
            totalAmount={totalAmount}
            busType={selectedBus?.type}
            onBack={() => navigate('boarding')}
            onContinue={handleValidatePassenger}
          />
        )}

        {currentPage === 'payment' && (
          <PaymentPage
            baseFare={baseFare}
            fee={fee}
            appliedOffer={appliedOffer}
            discountAmount={discountAmount}
            totalAmount={totalAmount}
            onBack={() => navigate('passenger')}
            onConfirm={handleConfirmBooking}
          />
        )}

        {currentPage === 'confirmed' && (
          <ConfirmedPage
            bookingCode={confirmedBooking?.bookingCode}
            routeLabel={routeLabel}
            passengerName={passenger.name}
            seatLabel={seatLabel}
            bus={selectedBus}
            onViewBookings={() => navigate('manage')}
          />
        )}

        {currentPage === 'manage' && (
          <ManagePage
            routeLabel={routeLabel}
            seatLabel={seatLabel}
            totalAmount={totalAmount}
            bus={selectedBus}
            onViewTicket={() => navigate('confirmed')}
            onContactSupport={() => navigate('support')}
            onToast={showToast}
          />
        )}

        {currentPage === 'offers' && (
          <OffersPage onSelectOffer={handleSelectOffer} />
        )}

        {currentPage === 'support' && <SupportPage onToast={showToast} />}

        {currentPage === 'login' && (
          <LoginPage
            user={user}
            onLoginSuccess={(loggedInUser) => {
              setUser(loggedInUser);
              localStorage.setItem('tripora_user', JSON.stringify(loggedInUser));
              showToast(`Signed in as ${loggedInUser.phone}`);
              navigate('home');
            }}
            onLogout={() => {
              setUser(null);
              localStorage.removeItem('tripora_user');
              showToast('Signed out.');
            }}
            onToast={showToast}
          />
        )}

        {currentPage === 'operator' && <OperatorPage />}
      </main>

      <Footer onNavigate={navigate} />
      <Toast message={toastMessage} />
    </>
  );
}

