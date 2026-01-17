import { useState } from 'react';
import type { Venue } from '@/app/data/mockData';
import { Star, Navigation2, X, MapPin } from 'lucide-react';

interface MapViewProps {
  venues: Venue[];
  selectedMarker: number | null;
  setSelectedMarker: (id: number | null) => void;
  onVenueSelect: (venueId: number) => void;
}

export default function MapView({ venues: filteredVenues, selectedMarker, setSelectedMarker, onVenueSelect }: MapViewProps) {
  const selectedVenueData = filteredVenues.find(v => v.id === selectedMarker);

  // Calculate map bounds
  const minLat = Math.min(...filteredVenues.map(v => v.lat));
  const maxLat = Math.max(...filteredVenues.map(v => v.lat));
  const minLng = Math.min(...filteredVenues.map(v => v.lng));
  const maxLng = Math.max(...filteredVenues.map(v => v.lng));

  // Convert lat/lng to pixel coordinates
  const latToY = (lat: number) => {
    const percent = (lat - minLat) / (maxLat - minLat);
    return percent * 100;
  };

  const lngToX = (lng: number) => {
    const percent = (lng - minLng) / (maxLng - minLng);
    return percent * 100;
  };

  return (
    <div className="relative size-full bg-gradient-to-br from-gray-100 to-gray-200">
      {/* Map Background with Grid */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />
        
        {/* Major Roads Visualization */}
        <svg className="absolute inset-0 w-full h-full">
          {/* Horizontal roads */}
          <line x1="0%" y1="25%" x2="100%" y2="25%" stroke="#FF6B35" strokeWidth="3" opacity="0.3" />
          <line x1="0%" y1="50%" x2="100%" y2="50%" stroke="#FF6B35" strokeWidth="4" opacity="0.4" />
          <line x1="0%" y1="75%" x2="100%" y2="75%" stroke="#FF6B35" strokeWidth="3" opacity="0.3" />
          
          {/* Vertical roads */}
          <line x1="25%" y1="0%" x2="25%" y2="100%" stroke="#9CA3AF" strokeWidth="2" opacity="0.3" strokeDasharray="5,5" />
          <line x1="50%" y1="0%" x2="50%" y2="100%" stroke="#FF6B35" strokeWidth="4" opacity="0.4" />
          <line x1="75%" y1="0%" x2="75%" y2="100%" stroke="#9CA3AF" strokeWidth="2" opacity="0.3" strokeDasharray="5,5" />
          
          {/* Diagonal connections */}
          <line x1="10%" y1="10%" x2="90%" y2="90%" stroke="#9CA3AF" strokeWidth="2" opacity="0.2" strokeDasharray="8,8" />
          <line x1="90%" y1="10%" x2="10%" y2="90%" stroke="#9CA3AF" strokeWidth="2" opacity="0.2" strokeDasharray="8,8" />
        </svg>

        {/* Area Labels */}
        <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm px-3 py-2 rounded-lg shadow-md">
          <p className="text-xs font-bold text-gray-700">DKI Jakarta</p>
          <p className="text-[10px] text-gray-500">{filteredVenues.length} venues</p>
        </div>

        {/* Compass */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-md">
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-gray-300 rounded-full" />
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-between py-1">
              <span className="text-[10px] font-bold text-[#FF6B35]">N</span>
              <span className="text-[10px] font-bold text-gray-400">S</span>
            </div>
            <div className="absolute inset-0 flex items-center justify-between px-1">
              <span className="text-[10px] font-bold text-gray-400">W</span>
              <span className="text-[10px] font-bold text-gray-400">E</span>
            </div>
          </div>
        </div>
      </div>

      {/* Venue Markers */}
      {filteredVenues.map((venue) => {
        const x = lngToX(venue.lng);
        const y = latToY(venue.lat);
        const isSelected = selectedMarker === venue.id;

        return (
          <button
            key={venue.id}
            onClick={() => setSelectedMarker(venue.id)}
            className="absolute transform -translate-x-1/2 -translate-y-full transition-all duration-200 hover:scale-110 group"
            style={{
              left: `${x}%`,
              top: `${100 - y}%`,
              zIndex: isSelected ? 20 : 10,
            }}
          >
            {/* Marker Pin */}
            <div className={`relative transition-all ${isSelected ? 'scale-125' : ''}`}>
              <MapPin
                className={`w-8 h-8 ${
                  isSelected
                    ? 'fill-[#FF6B35] text-[#FF6B35]'
                    : 'fill-red-500 text-red-500'
                } drop-shadow-lg`}
              />
              {/* Venue Icon/Initial */}
              <div className={`absolute top-1.5 left-1/2 -translate-x-1/2 ${
                isSelected ? 'text-white' : 'text-white'
              } text-[10px] font-bold`}>
                {venue.category.charAt(0)}
              </div>
            </div>

            {/* Hover Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <div className="bg-gray-900 text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap shadow-xl">
                <p className="font-bold">{venue.name}</p>
                <p className="text-gray-300">{venue.category}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span>{venue.rating}</span>
                </div>
              </div>
              <div className="w-2 h-2 bg-gray-900 transform rotate-45 -mt-1 mx-auto" />
            </div>

            {/* Pulsing effect for selected */}
            {isSelected && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[#FF6B35] rounded-full animate-ping opacity-75" />
            )}
          </button>
        );
      })}

      {/* Selected Venue Card Overlay */}
      {selectedMarker && selectedVenueData && (
        <div className="absolute bottom-6 left-4 right-4 z-[1000]">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <button
              onClick={() => setSelectedMarker(null)}
              className="absolute top-3 right-3 p-1.5 bg-black/20 hover:bg-black/30 rounded-full transition-colors z-10"
            >
              <X className="w-4 h-4 text-white" />
            </button>
            <div className="flex gap-4 p-4">
              <img
                src={selectedVenueData.image}
                alt={selectedVenueData.name}
                className="w-24 h-24 rounded-xl object-cover"
              />
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 mb-1">{selectedVenueData.name}</h3>
                <p className="text-xs text-gray-500 mb-2">{selectedVenueData.category}</p>
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold">{selectedVenueData.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <Navigation2 className="w-3 h-3" />
                    <span className="text-xs">{selectedVenueData.distance} km</span>
                  </div>
                  <span className="text-xs font-semibold text-gray-700">
                    Mulai dari 99k-an per sesi
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => onVenueSelect(selectedVenueData.id)}
                    className="flex-1 bg-[#FF6B35] hover:bg-[#ff5c26] text-white text-sm font-semibold py-2 rounded-lg transition-colors"
                  >
                    Lihat Detail
                  </button>
                  <button className="px-3 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold rounded-lg transition-colors">
                    <Navigation2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Zoom Controls */}
      <div className="absolute bottom-32 right-4 z-30 flex flex-col gap-2">
        <button className="bg-white hover:bg-gray-50 p-3 rounded-lg shadow-md transition-colors">
          <span className="text-xl font-bold text-gray-700">+</span>
        </button>
        <button className="bg-white hover:bg-gray-50 p-3 rounded-lg shadow-md transition-colors">
          <span className="text-xl font-bold text-gray-700">−</span>
        </button>
      </div>
    </div>
  );
}
