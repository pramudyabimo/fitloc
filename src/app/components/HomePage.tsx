import { useState, useEffect } from 'react';
import { Bell, MapPin, Mic, ChevronRight, Star, Navigation, ChevronDown } from 'lucide-react';
import { venues, categories, promos, type Category } from '@/app/data/mockData';
import { useAuth } from '@/app/context/AuthContext';
import { useNotifications } from '@/app/context/NotificationContext';
import NotificationPanel from '@/app/components/NotificationPanel';

interface HomePageProps {
  onVenueSelect: (venueId: number) => void;
}

export default function HomePage({ onVenueSelect }: HomePageProps) {
  const [currentPromo, setCurrentPromo] = useState(0);
  const [searchFocused, setSearchFocused] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState('Jakarta Selatan');
  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const { user } = useAuth();
  const { unreadCount } = useNotifications();

  const locations = [
    'Jakarta Selatan',
    'Jakarta Pusat',
    'Jakarta Utara',
    'Jakarta Barat',
    'Jakarta Timur',
    'Tangerang',
    'Bekasi',
    'Depok',
  ];

  // Auto-slide promo banner
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPromo((prev) => (prev + 1) % promos.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const getTimeGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Selamat Pagi';
    if (hour < 18) return 'Selamat Siang';
    return 'Selamat Malam';
  };

  const calculateCountdown = (endDate: string) => {
    const now = new Date();
    const end = new Date(endDate);
    const diff = end.getTime() - now.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    return `${days}h ${hours}j lagi`;
  };

  // Filter venues based on selected category
  const filteredVenues = selectedCategory
    ? venues.filter((venue) => venue.category.toLowerCase() === selectedCategory.toLowerCase())
    : venues;

  return (
    <div className="size-full bg-gray-50 overflow-auto">
      {/* Header Section */}
      <div className="bg-gradient-to-br from-[#FF6B35] to-[#ff8c5f] px-6 pt-8 pb-6 rounded-b-3xl shadow-lg">
        <div className="flex items-start justify-between mb-6">
          <div>
            <p className="text-orange-100 text-sm mb-1">{getTimeGreeting()},</p>
            <h1 className="text-white text-2xl font-bold">{user?.name || 'User'}</h1>
          </div>
          <button
            className="relative p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell className="w-6 h-6 text-white" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center font-bold">
              {unreadCount}
            </span>
          </button>
        </div>

        {/* Location Picker */}
        <div className="relative mb-6">
          <button
            onClick={() => setShowLocationPicker(!showLocationPicker)}
            className="flex items-center gap-2 text-white/90 hover:text-white transition-colors"
          >
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{selectedLocation}</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${showLocationPicker ? 'rotate-180' : ''}`} />
          </button>

          {showLocationPicker && (
            <div className="absolute top-full mt-2 left-0 right-0 bg-white rounded-xl shadow-xl z-10 max-h-64 overflow-auto">
              {locations.map((location) => (
                <button
                  key={location}
                  onClick={() => {
                    setSelectedLocation(location);
                    setShowLocationPicker(false);
                  }}
                  className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors ${
                    location === selectedLocation ? 'bg-orange-50 text-[#FF6B35] font-semibold' : 'text-gray-700'
                  }`}
                >
                  {location}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search Bar */}
        <div
          className={`bg-white rounded-2xl shadow-xl transition-all ${
            searchFocused ? 'ring-2 ring-orange-300' : ''
          }`}
        >
          <div className="flex items-center gap-3 px-4 py-3">
            <svg
              className="w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Cari gym, yoga, boxing..."
              className="flex-1 outline-none text-gray-700 placeholder:text-gray-400"
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Mic className="w-5 h-5 text-[#FF6B35]" />
            </button>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 py-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Kategori</h2>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(selectedCategory === category.name ? null : category.name)}
              className={`flex flex-col items-center gap-2 min-w-[80px] p-3 rounded-2xl shadow-sm transition-all hover:scale-105 ${
                selectedCategory === category.name
                  ? 'bg-gradient-to-br from-[#FF6B35] to-[#ff8c5f] text-white shadow-lg'
                  : 'bg-white hover:shadow-md'
              }`}
            >
              <span className="text-3xl">{category.icon}</span>
              <span className={`text-xs font-medium ${
                selectedCategory === category.name ? 'text-white' : 'text-gray-700'
              }`}>
                {category.name}
              </span>
            </button>
          ))}
        </div>
        {selectedCategory && (
          <div className="mt-3 flex items-center gap-2">
            <span className="text-sm text-gray-600">Filter:</span>
            <button
              onClick={() => setSelectedCategory(null)}
              className="inline-flex items-center gap-1 px-3 py-1 bg-orange-100 text-[#FF6B35] rounded-full text-sm font-medium"
            >
              {selectedCategory}
              <span className="ml-1">×</span>
            </button>
          </div>
        )}
      </div>

      {/* Promo Banner */}
      <div className="px-6 pb-6">
        <div className="relative rounded-2xl overflow-hidden shadow-lg">
          <div className="relative h-48">
            <img
              src={promos[currentPromo].image}
              alt={promos[currentPromo].title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <h3 className="text-xl font-bold mb-1">{promos[currentPromo].title}</h3>
              <p className="text-sm text-white/90 mb-2">{promos[currentPromo].description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs bg-red-500 px-3 py-1 rounded-full font-semibold">
                  ⏰ {calculateCountdown(promos[currentPromo].endDate)}
                </span>
                <div className="flex gap-1.5">
                  {promos.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentPromo(idx)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        idx === currentPromo ? 'bg-white w-6' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Nearby Venues */}
      <div className="px-6 pb-24">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">
            {selectedCategory ? `${selectedCategory} Terdekat` : 'Venue Terdekat'}
          </h2>
          <button className="text-sm text-[#FF6B35] font-semibold hover:text-[#ff5c26]">
            Lihat Semua
          </button>
        </div>

        <div className="space-y-4">
          {filteredVenues.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">Tidak ada venue ditemukan</p>
              <button
                onClick={() => setSelectedCategory(null)}
                className="mt-3 px-4 py-2 bg-[#FF6B35] text-white rounded-lg text-sm font-semibold"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            filteredVenues.map((venue) => (
              <div
                key={venue.id}
                onClick={() => onVenueSelect(venue.id)}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="flex gap-4 p-4">
                  <div className="relative">
                    <img
                      src={venue.image}
                      alt={venue.name}
                      className="w-28 h-28 rounded-xl object-cover"
                    />
                    {venue.verified && (
                      <div className="absolute -top-2 -right-2 w-7 h-7 bg-[#FF6B35] rounded-full flex items-center justify-center shadow-lg">
                        <svg
                          className="w-4 h-4 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1">{venue.name}</h3>
                        <p className="text-sm text-gray-600">{venue.category}</p>
                      </div>
                      <span
                        className={`px-2 py-1 rounded-lg text-xs font-semibold ${
                          venue.isOpen
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {venue.isOpen ? 'Buka' : 'Tutup'}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-gray-600 mb-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{venue.rating}</span>
                        <span>({venue.reviewCount})</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Navigation className="w-4 h-4 text-[#FF6B35]" />
                        <span>{venue.distance} km</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#FF6B35]">
                        Mulai dari 99k-an per sesi
                      </span>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Notification Panel */}
      {showNotifications && <NotificationPanel onClose={() => setShowNotifications(false)} />}
    </div>
  );
}