import { useState } from 'react';
import {
  Camera,
  ChevronRight,
  Calendar,
  Star,
  Heart,
  User,
  CreditCard,
  Bell,
  Shield,
  HelpCircle,
  Info,
  LogOut,
  X,
  Navigation,
} from 'lucide-react';
import { venues } from '@/app/data/mockData';
import { useAuth } from '@/app/context/AuthContext';

export default function ProfilePage() {
  const [showFavorites, setShowFavorites] = useState(false);
  const [favorites, setFavorites] = useState([1, 2, 5]); // Venue IDs
  const { user, logout } = useAuth();

  const favoriteVenues = venues.filter((v) => favorites.includes(v.id));

  const stats = {
    totalVisits: 24,
    reviewsGiven: 8,
    favoritesCount: favorites.length,
  };

  const settingsMenu = [
    {
      icon: User,
      label: 'Account',
      description: 'Edit profil dan informasi pribadi',
      action: () => console.log('Account'),
    },
    {
      icon: CreditCard,
      label: 'Payment Methods',
      description: 'Kelola metode pembayaran',
      action: () => console.log('Payment'),
    },
    {
      icon: Bell,
      label: 'Notification',
      description: 'Atur preferensi notifikasi',
      action: () => console.log('Notification'),
    },
    {
      icon: Shield,
      label: 'Privacy',
      description: 'Pengaturan privasi dan keamanan',
      action: () => console.log('Privacy'),
    },
    {
      icon: HelpCircle,
      label: 'Help',
      description: 'Bantuan dan FAQ',
      action: () => console.log('Help'),
    },
    {
      icon: Info,
      label: 'About',
      description: 'Tentang FitLoc v1.0.0',
      action: () => console.log('About'),
    },
  ];

  const removeFavorite = (venueId: number) => {
    setFavorites(favorites.filter((id) => id !== venueId));
  };

  // Get user initials for avatar
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="size-full bg-gray-50 overflow-auto pb-24">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-[#FF6B35] to-[#ff5c26] px-6 pt-12 pb-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-[#FF6B35] to-[#ff5c26] rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
              {user ? getInitials(user.name) : 'U'}
            </div>
            <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors">
              <Camera className="w-4 h-4 text-[#FF6B35]" />
            </button>
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white mb-1">{user?.name || 'User'}</h1>
            <p className="text-orange-100 text-sm mb-3">Member sejak Jan 2025</p>
            <button className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors">
              <span className="text-sm font-semibold text-white">Edit Profile</span>
              <ChevronRight className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="px-6 -mt-6 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl shadow-md p-4 text-center">
            <Calendar className="w-6 h-6 text-[#FF6B35] mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900 mb-1">{stats.totalVisits}</p>
            <p className="text-xs text-gray-600">Total Visits</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-4 text-center">
            <Star className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900 mb-1">{stats.reviewsGiven}</p>
            <p className="text-xs text-gray-600">Reviews</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-4 text-center">
            <Heart className="w-6 h-6 text-red-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900 mb-1">{stats.favoritesCount}</p>
            <p className="text-xs text-gray-600">Favorites</p>
          </div>
        </div>
      </div>

      {/* Favorites Section */}
      <div className="px-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Favorites</h2>
          <button
            onClick={() => setShowFavorites(true)}
            className="text-sm text-[#FF6B35] font-semibold hover:text-[#ff5c26]"
          >
            Lihat Semua
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {favoriteVenues.slice(0, 4).map((venue) => (
            <div
              key={venue.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow relative"
            >
              <button
                onClick={() => removeFavorite(venue.id)}
                className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors z-10 shadow-md"
              >
                <X className="w-4 h-4 text-gray-700" />
              </button>
              <img
                src={venue.image}
                alt={venue.name}
                className="w-full h-32 object-cover"
              />
              <div className="p-3">
                <h3 className="font-bold text-gray-900 text-sm mb-1 truncate">{venue.name}</h3>
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-semibold text-gray-700">{venue.rating}</span>
                </div>
                <button className="w-full py-2 bg-[#FF6B35] hover:bg-[#ff5c26] text-white text-xs font-semibold rounded-lg transition-colors">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Settings List */}
      <div className="px-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Pengaturan</h2>
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          {settingsMenu.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                onClick={item.action}
                className={`w-full flex items-center gap-4 px-4 py-4 hover:bg-gray-50 transition-colors ${
                  index !== settingsMenu.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <div className="p-2 bg-orange-50 rounded-xl">
                  <Icon className="w-5 h-5 text-[#FF6B35]" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-gray-900 mb-0.5">{item.label}</p>
                  <p className="text-xs text-gray-500">{item.description}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            );
          })}
        </div>

        {/* Logout Button */}
        <button
          className="w-full mt-4 flex items-center justify-center gap-3 py-4 bg-white hover:bg-red-50 rounded-2xl shadow-md transition-colors group"
          onClick={logout}
        >
          <LogOut className="w-5 h-5 text-red-600" />
          <span className="font-semibold text-red-600">Logout</span>
        </button>
      </div>

      {/* Favorites Modal */}
      {showFavorites && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setShowFavorites(false)}
          />
          <div className="fixed inset-0 z-50 bg-white overflow-auto animate-in slide-in-from-bottom">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
              <h2 className="text-xl font-bold text-gray-900">
                Favorites ({favoriteVenues.length})
              </h2>
              <button
                onClick={() => setShowFavorites(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-700" />
              </button>
            </div>

            {/* Favorites Grid */}
            <div className="px-6 py-6 grid grid-cols-2 gap-4">
              {favoriteVenues.map((venue) => (
                <div
                  key={venue.id}
                  className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow relative"
                >
                  <button
                    onClick={() => removeFavorite(venue.id)}
                    className="absolute top-3 right-3 p-2 bg-white/95 backdrop-blur-sm rounded-full hover:bg-white transition-colors z-10 shadow-lg"
                  >
                    <Heart className="w-5 h-5 fill-red-500 text-red-500" />
                  </button>
                  <img
                    src={venue.image}
                    alt={venue.name}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 mb-1 truncate">{venue.name}</h3>
                    <p className="text-xs text-gray-500 mb-2">{venue.category}</p>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-semibold">{venue.rating}</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-600">
                        <Navigation className="w-3 h-3" />
                        <span className="text-xs">{venue.distance} km</span>
                      </div>
                    </div>
                    <button className="w-full py-2.5 bg-[#FF6B35] hover:bg-[#ff5c26] text-white text-sm font-semibold rounded-lg transition-colors">
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {favoriteVenues.length === 0 && (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Belum ada favorites
                </h3>
                <p className="text-gray-500">Tambahkan venue favorit Anda di sini</p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}