import { useState } from 'react';
import {
  MapPin,
  Navigation2,
  SlidersHorizontal,
  X,
  Star,
  List,
  Map,
  ChevronDown,
} from 'lucide-react';
import { venues } from '@/app/data/mockData';
import MapView from '@/app/components/MapView';

interface ExplorePageProps {
  onVenueSelect: (venueId: number) => void;
}

export default function ExplorePage({ onVenueSelect }: ExplorePageProps) {
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedMarker, setSelectedMarker] = useState<number | null>(null);
  const [filters, setFilters] = useState({
    distance: 50,
    priceRange: [0, 3],
    minRating: 0,
    facilities: [] as string[],
    openNow: false,
  });
  const [sortBy, setSortBy] = useState<'distance' | 'rating' | 'price'>('distance');

  const allFacilities = ['AC', 'Parking', 'Locker', 'Shower', 'WiFi', 'Cafe'];

  const filteredVenues = venues.filter((venue) => {
    if (venue.distance > filters.distance) return false;
    if (venue.rating < filters.minRating) return false;
    if (filters.openNow && !venue.isOpen) return false;
    return true;
  });

  const sortedVenues = [...filteredVenues].sort((a, b) => {
    if (sortBy === 'distance') return a.distance - b.distance;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="size-full bg-gray-50 relative">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-white shadow-md">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-xl font-bold text-gray-900">Explore</h1>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowFilters(true)}
                className="p-2 bg-[#FF6B35] text-white rounded-lg hover:bg-[#ff5c26] transition-colors"
              >
                <SlidersHorizontal className="w-5 h-5" />
              </button>
              <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                <Navigation2 className="w-5 h-5 text-[#FF6B35]" />
              </button>
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('map')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md transition-all ${
                viewMode === 'map'
                  ? 'bg-white shadow-sm text-[#FF6B35] font-semibold'
                  : 'text-gray-600'
              }`}
            >
              <Map className="w-4 h-4" />
              <span className="text-sm">Map</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md transition-all ${
                viewMode === 'list'
                  ? 'bg-white shadow-sm text-[#FF6B35] font-semibold'
                  : 'text-gray-600'
              }`}
            >
              <List className="w-4 h-4" />
              <span className="text-sm">List</span>
            </button>
          </div>
        </div>
      </div>

      {/* Map View */}
      {viewMode === 'map' && (
        <div className="size-full pt-32">
          <MapView
            venues={sortedVenues}
            selectedMarker={selectedMarker}
            setSelectedMarker={setSelectedMarker}
            onVenueSelect={onVenueSelect}
          />
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="size-full pt-32 overflow-auto pb-6">
          <div className="px-4">
            {/* Sort Options */}
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-gray-600">{sortedVenues.length} venue ditemukan</p>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm font-medium text-gray-700 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF6B35]"
                >
                  <option value="distance">Terdekat</option>
                  <option value="rating">Rating Tertinggi</option>
                  <option value="price">Harga</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>

            {/* Venue List */}
            <div className="space-y-4">
              {sortedVenues.map((venue) => (
                <div
                  key={venue.id}
                  onClick={() => onVenueSelect(venue.id)}
                  className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all cursor-pointer"
                >
                  <div className="flex gap-4 p-4">
                    <div className="relative w-28 h-28 flex-shrink-0">
                      <img
                        src={venue.image}
                        alt={venue.name}
                        className="w-full h-full rounded-xl object-cover"
                      />
                      {venue.verified && (
                        <div className="absolute top-2 left-2 bg-[#FF6B35] text-white text-xs px-2 py-0.5 rounded-full font-semibold">
                          ✓
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="font-bold text-gray-900 truncate">{venue.name}</h3>
                        <span
                          className={`ml-2 px-2 py-0.5 rounded-full text-xs font-semibold ${
                            venue.isOpen
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {venue.isOpen ? 'Buka' : 'Tutup'}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mb-2">{venue.category}</p>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-semibold">{venue.rating}</span>
                          <span className="text-xs text-gray-500">({venue.reviewCount})</span>
                        </div>
                        <div className="flex items-center gap-1 text-gray-600">
                          <Navigation2 className="w-3 h-3" />
                          <span className="text-xs">{venue.distance} km</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#FF6B35]">Mulai dari 99k-an per sesi</span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-600">
                          {venue.facilities.slice(0, 2).join(', ')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Filter Panel */}
      {showFilters && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setShowFilters(false)}
          />
          <div className="fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-3xl shadow-2xl max-h-[80vh] overflow-auto animate-in slide-in-from-bottom">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Filter</h2>
              <button
                onClick={() => setShowFilters(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-6 space-y-6">
              {/* Distance Slider */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Jarak Maksimal: {filters.distance} km
                </label>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={filters.distance}
                  onChange={(e) =>
                    setFilters({ ...filters, distance: Number(e.target.value) })
                  }
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#FF6B35]"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>1 km</span>
                  <span>50 km</span>
                </div>
              </div>

              {/* Rating */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Rating Minimum
                </label>
                <div className="flex gap-2">
                  {[0, 3, 4, 4.5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setFilters({ ...filters, minRating: rating })}
                      className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                        filters.minRating === rating
                          ? 'bg-[#FF6B35] text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {rating === 0 ? 'Semua' : `${rating}+`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Facilities */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Fasilitas
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {allFacilities.map((facility) => (
                    <button
                      key={facility}
                      onClick={() => {
                        const newFacilities = filters.facilities.includes(facility)
                          ? filters.facilities.filter((f) => f !== facility)
                          : [...filters.facilities, facility];
                        setFilters({ ...filters, facilities: newFacilities });
                      }}
                      className={`py-2 rounded-lg text-sm font-medium transition-all ${
                        filters.facilities.includes(facility)
                          ? 'bg-[#FF6B35] text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {facility}
                    </button>
                  ))}
                </div>
              </div>

              {/* Open Now Toggle */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-900">Buka Sekarang</span>
                <button
                  onClick={() => setFilters({ ...filters, openNow: !filters.openNow })}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    filters.openNow ? 'bg-[#FF6B35]' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                      filters.openNow ? 'translate-x-6' : ''
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 flex gap-3">
              <button
                onClick={() =>
                  setFilters({
                    distance: 50,
                    priceRange: [0, 3],
                    minRating: 0,
                    facilities: [],
                    openNow: false,
                  })
                }
                className="flex-1 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors"
              >
                Reset
              </button>
              <button
                onClick={() => setShowFilters(false)}
                className="flex-1 py-3 bg-[#FF6B35] text-white font-semibold rounded-xl hover:bg-[#ff5c26] transition-colors"
              >
                Terapkan
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}