import { useState, useEffect } from 'react';
import { Home, Search, MapPin, Calendar, User } from 'lucide-react';
import HomePage from '@/app/components/HomePage';
import ExplorePage from '@/app/components/ExplorePage';
import VenueDetailPage from '@/app/components/VenueDetailPage';
import BookingPage from '@/app/components/BookingPage';
import ProfilePage from '@/app/components/ProfilePage';
import LoginPage from '@/app/components/LoginPage';
import RegisterPage from '@/app/components/RegisterPage';
import LocationPermissionModal from '@/app/components/LocationPermissionModal';
import { AuthProvider, useAuth } from '@/app/context/AuthContext';
import { NotificationProvider } from '@/app/context/NotificationContext';

function MainApp() {
  const [activePage, setActivePage] = useState('home');
  const [selectedVenue, setSelectedVenue] = useState<number | null>(null);
  const [authPage, setAuthPage] = useState<'login' | 'register'>('login');
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [locationPermissionAsked, setLocationPermissionAsked] = useState(false);
  const { isAuthenticated } = useAuth();

  // Show location permission modal after successful login
  useEffect(() => {
    if (isAuthenticated && !locationPermissionAsked) {
      const timer = setTimeout(() => {
        setShowLocationModal(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, locationPermissionAsked]);

  const handleAcceptLocation = () => {
    setLocationPermissionAsked(true);
    setShowLocationModal(false);
    // Store in localStorage for persistence
    localStorage.setItem('fitloc_location_permission', 'granted');
  };

  const handleDenyLocation = () => {
    setLocationPermissionAsked(true);
    setShowLocationModal(false);
    localStorage.setItem('fitloc_location_permission', 'denied');
  };

  // If not authenticated, show login/register pages
  if (!isAuthenticated) {
    if (authPage === 'login') {
      return <LoginPage onSwitchToRegister={() => setAuthPage('register')} />;
    }
    return <RegisterPage onSwitchToLogin={() => setAuthPage('login')} />;
  }

  const renderPage = () => {
    if (selectedVenue !== null) {
      return <VenueDetailPage venueId={selectedVenue} onBack={() => setSelectedVenue(null)} />;
    }

    switch (activePage) {
      case 'home':
        return <HomePage onVenueSelect={setSelectedVenue} />;
      case 'explore':
        return <ExplorePage onVenueSelect={setSelectedVenue} />;
      case 'booking':
        return <BookingPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <HomePage onVenueSelect={setSelectedVenue} />;
    }
  };

  return (
    <div className="size-full flex flex-col bg-gray-50">
      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {renderPage()}
      </div>

      {/* Bottom Navigation - Hidden when viewing venue detail */}
      {selectedVenue === null && (
        <nav className="bg-white border-t border-gray-200 px-4 py-2 safe-area-bottom">
          <div className="flex items-center justify-around max-w-md mx-auto">
            <button
              onClick={() => setActivePage('home')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
                activePage === 'home' ? 'text-[#FF6B35]' : 'text-gray-600'
              }`}
            >
              <Home className={`w-6 h-6 ${activePage === 'home' ? 'fill-[#FF6B35]' : ''}`} />
              <span className="text-xs font-medium">Home</span>
            </button>

            <button
              onClick={() => setActivePage('explore')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
                activePage === 'explore' ? 'text-[#FF6B35]' : 'text-gray-600'
              }`}
            >
              <MapPin className={`w-6 h-6 ${activePage === 'explore' ? 'fill-[#FF6B35]' : ''}`} />
              <span className="text-xs font-medium">Explore</span>
            </button>

            <button
              onClick={() => setActivePage('booking')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
                activePage === 'booking' ? 'text-[#FF6B35]' : 'text-gray-600'
              }`}
            >
              <Calendar className={`w-6 h-6 ${activePage === 'booking' ? 'fill-[#FF6B35]' : ''}`} />
              <span className="text-xs font-medium">Booking</span>
            </button>

            <button
              onClick={() => setActivePage('profile')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
                activePage === 'profile' ? 'text-[#FF6B35]' : 'text-gray-600'
              }`}
            >
              <User className={`w-6 h-6 ${activePage === 'profile' ? 'fill-[#FF6B35]' : ''}`} />
              <span className="text-xs font-medium">Profile</span>
            </button>
          </div>
        </nav>
      )}
      {/* Location Permission Modal */}
      {showLocationModal && (
        <LocationPermissionModal
          onAccept={handleAcceptLocation}
          onDeny={handleDenyLocation}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <MainApp />
      </NotificationProvider>
    </AuthProvider>
  );
}