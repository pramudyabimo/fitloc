import { useState } from 'react';
import {
  ArrowLeft,
  Share2,
  Heart,
  Phone,
  Navigation,
  Star,
  Clock,
  MapPin,
  Wifi,
  Car,
  Lock,
  Droplet,
  Coffee,
  Wind,
  Calendar,
} from 'lucide-react';
import { venues, bookings } from '@/app/data/mockData';
import BookingModal from '@/app/components/BookingModal';
import PaymentPage from '@/app/components/PaymentPage';

interface VenueDetailPageProps {
  venueId: number;
  onBack: () => void;
}

export default function VenueDetailPage({ venueId, onBack }: VenueDetailPageProps) {
  const venue = venues.find((v) => v.id === venueId);
  const [currentImage, setCurrentImage] = useState(0);
  const [activeTab, setActiveTab] = useState<'about' | 'services' | 'schedule' | 'reviews'>('about');
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedScheduleClass, setSelectedScheduleClass] = useState<string | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  const [tempBookingData, setTempBookingData] = useState<{
    service: string;
    date: string;
    time: string;
    price: number;
  } | null>(null);

  if (!venue) {
    return (
      <div className="size-full flex items-center justify-center">
        <p>Venue not found</p>
      </div>
    );
  }

  const facilityIcons: Record<string, any> = {
    AC: Wind,
    Parking: Car,
    Locker: Lock,
    Shower: Droplet,
    WiFi: Wifi,
    Cafe: Coffee,
  };

  // Get unique class names from schedule
  const classNames = Array.from(new Set(venue.schedule.map((s) => s.className).filter(Boolean)));
  
  // Filter schedule by selected class
  const filteredSchedule = selectedScheduleClass
    ? venue.schedule.filter((s) => s.className === selectedScheduleClass)
    : venue.schedule;

  const handleBooking = (bookingData: { service: string; date: string; time: string; price: number }) => {
    // Save the booking data and show payment page
    setTempBookingData(bookingData);
    setShowBookingModal(false);
    setShowPayment(true);
  };

  const handlePaymentSuccess = () => {
    // In a real app, this would save to database
    console.log('Booking created:', tempBookingData);
    setShowPayment(false);
    setTempBookingData(null);
    alert('Pembayaran berhasil! Booking Anda telah dikonfirmasi. Lihat e-ticket di halaman Booking.');
  };

  return (
    <div className="size-full bg-white overflow-auto">
      {/* Image Gallery */}
      <div className="relative h-80">
        <img
          src={venue.images[currentImage]}
          alt={venue.name}
          className="w-full h-full object-cover"
        />

        {/* Top Actions */}
        <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between bg-gradient-to-b from-black/50 to-transparent">
          <button
            onClick={onBack}
            className="p-2.5 bg-white/95 backdrop-blur-sm rounded-full hover:bg-white transition-colors shadow-lg"
          >
            <ArrowLeft className="w-5 h-5 text-gray-900" />
          </button>
          <div className="flex items-center gap-2">
            <button className="p-2.5 bg-white/95 backdrop-blur-sm rounded-full hover:bg-white transition-colors shadow-lg">
              <Share2 className="w-5 h-5 text-gray-900" />
            </button>
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="p-2.5 bg-white/95 backdrop-blur-sm rounded-full hover:bg-white transition-colors shadow-lg"
            >
              <Heart
                className={`w-5 h-5 ${
                  isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-900'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Image Pagination Dots */}
        {venue.images.length > 1 && (
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
            {venue.images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImage(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === currentImage ? 'w-8 bg-white' : 'w-2 bg-white/50'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Venue Header Info */}
      <div className="px-6 py-5 border-b border-gray-200">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h1 className="text-2xl font-bold text-gray-900">{venue.name}</h1>
              {venue.verified && (
                <div className="p-1 bg-orange-100 rounded-full">
                  <svg className="w-4 h-4 text-[#FF6B35]" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="px-3 py-1 bg-orange-100 text-[#FF6B35] text-xs font-semibold rounded-full">
                {venue.category}
              </span>
              <span
                className={`px-3 py-1 text-xs font-semibold rounded-full ${
                  venue.isOpen ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}
              >
                {venue.isOpen ? 'Buka Sekarang' : 'Tutup'}
              </span>
            </div>
          </div>
        </div>

        {/* Rating and Distance */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(venue.rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="font-semibold text-gray-900">{venue.rating}</span>
            <span className="text-gray-600">({venue.reviewCount} ulasan)</span>
          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <Navigation className="w-4 h-4 text-[#FF6B35]" />
            <span className="text-sm">{venue.distance} km</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
            <Phone className="w-5 h-5" />
            <span>Hubungi</span>
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
            <Navigation className="w-5 h-5" />
            <span>Petunjuk</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 px-6">
        <div className="flex gap-1">
          {(['about', 'services', 'schedule', 'reviews'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-4 py-3 text-sm font-semibold capitalize transition-colors ${
                activeTab === tab ? 'text-[#FF6B35]' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab === 'about' && 'Tentang'}
              {tab === 'services' && 'Layanan'}
              {tab === 'schedule' && 'Jadwal'}
              {tab === 'reviews' && 'Ulasan'}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF6B35]" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="px-6 py-6 pb-32">
        {activeTab === 'about' && (
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-gray-900 mb-3">Deskripsi</h3>
              <p className="text-gray-600 leading-relaxed">{venue.about}</p>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 mb-3">Alamat</h3>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#FF6B35] mt-0.5" />
                <p className="text-gray-600">{venue.address}</p>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 mb-3">Fasilitas</h3>
              <div className="grid grid-cols-3 gap-3">
                {venue.facilities.map((facility) => {
                  const Icon = facilityIcons[facility] || Wind;
                  return (
                    <div
                      key={facility}
                      className="flex flex-col items-center gap-2 p-3 bg-gray-50 rounded-xl"
                    >
                      <Icon className="w-6 h-6 text-[#FF6B35]" />
                      <span className="text-xs font-medium text-gray-700">{facility}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="space-y-3">
            {venue.services.map((service) => (
              <div
                key={service.id}
                onClick={() =>
                  setSelectedService(selectedService === service.id ? null : service.id)
                }
                className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                  selectedService === service.id
                    ? 'border-[#FF6B35] bg-orange-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-1">{service.name}</h4>
                    <p className="text-sm text-gray-600">{service.duration}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#FF6B35] text-lg">
                      Rp {service.price.toLocaleString('id-ID')}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'schedule' && (
          <div className="space-y-4">
            {/* Class Filter */}
            {classNames.length > 0 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                <button
                  onClick={() => setSelectedScheduleClass(null)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                    selectedScheduleClass === null
                      ? 'bg-[#FF6B35] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Semua Kelas
                </button>
                {classNames.map((className) => (
                  <button
                    key={className}
                    onClick={() => setSelectedScheduleClass(className!)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                      selectedScheduleClass === className
                        ? 'bg-[#FF6B35] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {className}
                  </button>
                ))}
              </div>
            )}

            {/* Schedule List */}
            <div className="space-y-3">
              {filteredSchedule.map((schedule, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                  <div className="p-3 bg-[#FF6B35] rounded-lg">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-bold text-gray-900">{schedule.day}</p>
                      {schedule.className && (
                        <span className="px-2 py-0.5 bg-orange-100 text-[#FF6B35] text-xs font-semibold rounded-full">
                          {schedule.className}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{schedule.hours}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-4">
            {venue.reviews.length === 0 ? (
              <div className="text-center py-8">
                <Star className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Belum ada ulasan</p>
              </div>
            ) : (
              venue.reviews.map((review) => (
                <div key={review.id} className="pb-4 border-b border-gray-200 last:border-0">
                  <div className="flex items-start gap-3 mb-3">
                    <img
                      src={review.userPhoto}
                      alt={review.userName}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold text-gray-900">{review.userName}</h4>
                        <span className="text-xs text-gray-500">{review.date}</span>
                      </div>
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-gray-600 text-sm">{review.comment}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4 shadow-lg">
        <div className="flex items-center gap-4">
          <div>
            <p className="text-sm text-gray-600 mb-1">Harga mulai dari</p>
            <p className="font-bold text-[#FF6B35] text-xl">
              Rp {Math.min(...venue.services.map((s) => s.price)).toLocaleString('id-ID')}
            </p>
          </div>
          <button
            onClick={() => setShowBookingModal(true)}
            className="flex-1 py-4 bg-gradient-to-r from-[#FF6B35] to-[#ff8c5f] text-white rounded-xl font-bold hover:from-[#ff5c26] hover:to-[#ff7d50] transition-all shadow-lg"
          >
            Quick Book
          </button>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <BookingModal
          venue={venue}
          onClose={() => setShowBookingModal(false)}
          onBook={handleBooking}
        />
      )}

      {/* Payment Page */}
      {showPayment && tempBookingData && (
        <PaymentPage
          bookingDetails={{
            venueName: venue.name,
            service: tempBookingData.service,
            date: tempBookingData.date,
            time: tempBookingData.time,
            price: tempBookingData.price,
          }}
          onPaymentSuccess={handlePaymentSuccess}
          onBack={() => {
            setShowPayment(false);
            setShowBookingModal(true);
          }}
        />
      )}
    </div>
  );
}