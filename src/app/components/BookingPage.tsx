import { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Navigation,
  RotateCcw,
  X,
  QrCode,
  Plus,
  ChevronRight,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { bookings } from '@/app/data/mockData';

export default function BookingPage() {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'history' | 'cancelled'>('upcoming');
  const [selectedBooking, setSelectedBooking] = useState<string | null>(null);
  const [showQRCode, setShowQRCode] = useState(false);
  const [qrBookingId, setQRBookingId] = useState<string | null>(null);

  const filteredBookings = bookings.filter((booking) => {
    if (activeTab === 'upcoming') return booking.status === 'upcoming';
    if (activeTab === 'history') return booking.status === 'completed';
    if (activeTab === 'cancelled') return booking.status === 'cancelled';
    return false;
  });

  const upcomingCount = bookings.filter((b) => b.status === 'upcoming').length;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-orange-100 text-[#FF6B35]';
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'Akan Datang';
      case 'completed':
        return 'Selesai';
      case 'cancelled':
        return 'Dibatalkan';
      default:
        return status;
    }
  };

  const handleShowQRCode = (bookingId: string) => {
    setQRBookingId(bookingId);
    setShowQRCode(true);
  };

  const selectedBookingData = qrBookingId
    ? bookings.find((b) => b.id === qrBookingId)
    : null;

  return (
    <div className="size-full bg-gray-50 overflow-auto">
      {/* Header */}
      <div className="bg-white px-6 pt-8 pb-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Booking Saya</h1>

        {/* Tab Navigation */}
        <div className="flex gap-2 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`relative px-4 py-3 text-sm font-semibold transition-colors ${
              activeTab === 'upcoming' ? 'text-[#FF6B35]' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Akan Datang
            {upcomingCount > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-orange-100 text-[#FF6B35] text-xs font-bold rounded-full">
                {upcomingCount}
              </span>
            )}
            {activeTab === 'upcoming' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF6B35]" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`relative px-4 py-3 text-sm font-semibold transition-colors ${
              activeTab === 'history' ? 'text-[#FF6B35]' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Riwayat
            {activeTab === 'history' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF6B35]" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('cancelled')}
            className={`relative px-4 py-3 text-sm font-semibold transition-colors ${
              activeTab === 'cancelled' ? 'text-[#FF6B35]' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Dibatalkan
            {activeTab === 'cancelled' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF6B35]" />
            )}
          </button>
        </div>
      </div>

      {/* Booking List */}
      <div className="px-6 py-4 space-y-4 pb-24">
        {filteredBookings.length === 0 ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <Calendar className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Belum ada booking
            </h3>
            <p className="text-gray-600 mb-6">
              {activeTab === 'upcoming' && 'Anda belum memiliki booking yang akan datang'}
              {activeTab === 'history' && 'Anda belum memiliki riwayat booking'}
              {activeTab === 'cancelled' && 'Anda belum memiliki booking yang dibatalkan'}
            </p>
            <button className="px-6 py-3 bg-gradient-to-r from-[#FF6B35] to-[#ff8c5f] text-white rounded-lg font-semibold hover:from-[#ff5c26] hover:to-[#ff7d50] transition-all shadow-lg">
              Cari Venue
            </button>
          </div>
        ) : (
          filteredBookings.map((booking) => (
            <div
              key={booking.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="p-4">
                <div className="flex gap-4">
                  {/* Venue Image */}
                  <img
                    src={booking.venueImage}
                    alt={booking.venueName}
                    className="w-24 h-24 rounded-xl object-cover"
                  />

                  {/* Booking Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-gray-900">{booking.venueName}</h3>
                        <p className="text-sm text-gray-600">{booking.service}</p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                          booking.status
                        )}`}
                      >
                        {getStatusText(booking.status)}
                      </span>
                    </div>

                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(booking.date)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{booking.time} WIB</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
                  {booking.status === 'upcoming' && (
                    <>
                      <button
                        onClick={() => handleShowQRCode(booking.id)}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#FF6B35] to-[#ff8c5f] text-white rounded-lg font-semibold hover:from-[#ff5c26] hover:to-[#ff7d50] transition-all"
                      >
                        <QrCode className="w-4 h-4" />
                        <span>E-Ticket</span>
                      </button>
                      <button className="flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                        <Navigation className="w-4 h-4" />
                        <span>Petunjuk</span>
                      </button>
                    </>
                  )}

                  {booking.status === 'completed' && (
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-[#FF6B35] text-[#FF6B35] rounded-lg font-semibold hover:bg-orange-50 transition-colors">
                      <RotateCcw className="w-4 h-4" />
                      <span>Book Lagi</span>
                    </button>
                  )}

                  {booking.status === 'cancelled' && (
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#FF6B35] to-[#ff8c5f] text-white rounded-lg font-semibold hover:from-[#ff5c26] hover:to-[#ff7d50] transition-all">
                      <Plus className="w-4 h-4" />
                      <span>Book Ulang</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* QR Code Modal */}
      {showQRCode && selectedBookingData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-900">E-Ticket</h3>
              <button
                onClick={() => setShowQRCode(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="text-center">
              <div className="inline-block p-6 bg-white rounded-2xl border-2 border-gray-200 mb-6">
                <QRCodeSVG
                  value={selectedBookingData.qrCode}
                  size={200}
                  level="H"
                  includeMargin={false}
                />
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 mb-4 border border-orange-200">
                <h4 className="font-bold text-gray-900 mb-2">{selectedBookingData.venueName}</h4>
                <p className="text-sm text-gray-600 mb-3">{selectedBookingData.service}</p>
                <div className="space-y-1 text-sm">
                  <div className="flex items-center justify-center gap-2 text-gray-700">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(selectedBookingData.date)}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-gray-700">
                    <Clock className="w-4 h-4" />
                    <span>{selectedBookingData.time} WIB</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-gray-500 mb-4">
                Tunjukkan QR code ini kepada staff untuk check-in
              </p>

              <p className="text-sm font-semibold text-gray-900">
                Booking ID: {selectedBookingData.id}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
