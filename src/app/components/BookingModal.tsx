import { useState } from 'react';
import { X, Calendar, Clock, Package } from 'lucide-react';
import { Venue } from '@/app/data/mockData';

interface BookingModalProps {
  venue: Venue;
  onClose: () => void;
  onBook: (bookingData: { service: string; date: string; time: string; price: number }) => void;
}

export default function BookingModal({ venue, onClose, onBook }: BookingModalProps) {
  const [selectedService, setSelectedService] = useState(venue.services[0]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const availableTimes = [
    '06:00', '07:00', '08:00', '09:00', '10:00', '11:00',
    '12:00', '13:00', '14:00', '15:00', '16:00', '17:00',
    '18:00', '19:00', '20:00', '21:00'
  ];

  const handleBook = () => {
    if (!selectedDate || !selectedTime) {
      alert('Mohon pilih tanggal dan waktu kunjungan');
      return;
    }

    onBook({
      service: selectedService.name,
      date: selectedDate,
      time: selectedTime,
      price: selectedService.price,
    });
    onClose();
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4">
      <div className="bg-white rounded-t-3xl sm:rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Quick Book</h3>
            <p className="text-sm text-gray-600 mt-1">{venue.name}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Pilih Paket */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-3">
              <Package className="w-5 h-5 text-[#FF6B35]" />
              Pilih Paket
            </label>
            <div className="space-y-3">
              {venue.services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setSelectedService(service)}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                    selectedService.id === service.id
                      ? 'border-[#FF6B35] bg-orange-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-900">{service.name}</h4>
                      <p className="text-sm text-gray-600 mt-1">{service.duration}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-[#FF6B35]">
                        Rp {service.price.toLocaleString('id-ID')}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Pilih Tanggal */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-3">
              <Calendar className="w-5 h-5 text-[#FF6B35]" />
              Tanggal Kunjungan
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={today}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#FF6B35] focus:outline-none transition-colors"
            />
          </div>

          {/* Pilih Waktu */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-3">
              <Clock className="w-5 h-5 text-[#FF6B35]" />
              Waktu Kunjungan
            </label>
            <div className="grid grid-cols-4 gap-2">
              {availableTimes.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`py-2 px-3 rounded-lg border-2 text-sm font-medium transition-all ${
                    selectedTime === time
                      ? 'border-[#FF6B35] bg-orange-50 text-[#FF6B35]'
                      : 'border-gray-200 text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-5 border border-orange-200">
            <h4 className="font-semibold text-gray-900 mb-3">Ringkasan Booking</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Venue</span>
                <span className="font-medium text-gray-900">{venue.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Paket</span>
                <span className="font-medium text-gray-900">{selectedService.name}</span>
              </div>
              {selectedDate && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Tanggal</span>
                  <span className="font-medium text-gray-900">
                    {new Date(selectedDate).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              )}
              {selectedTime && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Waktu</span>
                  <span className="font-medium text-gray-900">{selectedTime}</span>
                </div>
              )}
              <div className="pt-3 mt-3 border-t border-orange-300 flex justify-between">
                <span className="font-semibold text-gray-900">Total</span>
                <span className="font-bold text-[#FF6B35] text-lg">
                  Rp {selectedService.price.toLocaleString('id-ID')}
                </span>
              </div>
            </div>
          </div>

          {/* Book Button */}
          <button
            onClick={handleBook}
            className="w-full py-4 bg-gradient-to-r from-[#FF6B35] to-[#ff8c5f] text-white rounded-xl font-bold text-lg hover:from-[#ff5c26] hover:to-[#ff7d50] transition-all shadow-lg"
          >
            Konfirmasi Booking
          </button>
        </div>
      </div>
    </div>
  );
}
