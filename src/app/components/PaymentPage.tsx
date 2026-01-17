import { useState } from 'react';
import {
  CreditCard,
  Wallet,
  Smartphone,
  Building2,
  Check,
  ArrowLeft,
  X,
} from 'lucide-react';

interface PaymentPageProps {
  bookingDetails: {
    venueName: string;
    service: string;
    date: string;
    time: string;
    price: number;
  };
  onPaymentSuccess: () => void;
  onBack: () => void;
}

const paymentMethods = [
  {
    id: 'credit-card',
    name: 'Kartu Kredit/Debit',
    description: 'Visa, Mastercard, JCB',
    icon: CreditCard,
    available: true,
  },
  {
    id: 'e-wallet',
    name: 'E-Wallet',
    description: 'GoPay, OVO, DANA, ShopeePay',
    icon: Wallet,
    available: true,
  },
  {
    id: 'qris',
    name: 'QRIS',
    description: 'Scan QR dengan aplikasi banking',
    icon: Smartphone,
    available: true,
  },
  {
    id: 'bank-transfer',
    name: 'Transfer Bank',
    description: 'BCA, Mandiri, BNI, BRI',
    icon: Building2,
    available: true,
  },
];

export default function PaymentPage({
  bookingDetails,
  onPaymentSuccess,
  onBack,
}: PaymentPageProps) {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handlePayment = () => {
    if (!selectedMethod) return;
    
    setProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setProcessing(false);
      setShowConfirmation(true);
      
      // Auto-proceed to success after showing confirmation
      setTimeout(() => {
        onPaymentSuccess();
      }, 2000);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-gray-50 z-50 overflow-auto">
      {/* Header */}
      <div className="sticky top-0 bg-white shadow-sm z-10">
        <div className="px-4 py-4 flex items-center">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-900 ml-3">Pembayaran</h1>
        </div>
      </div>

      {/* Booking Summary */}
      <div className="px-4 py-4 bg-white mb-2">
        <h2 className="text-sm font-semibold text-gray-600 mb-3">
          Ringkasan Booking
        </h2>
        <div className="bg-gradient-to-r from-[#FF6B35] to-[#ff5c26] rounded-xl p-4 text-white">
          <h3 className="font-bold mb-1">{bookingDetails.venueName}</h3>
          <p className="text-sm opacity-90 mb-3">{bookingDetails.service}</p>
          <div className="flex items-center justify-between text-sm">
            <span>{bookingDetails.date}</span>
            <span>{bookingDetails.time}</span>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="px-4 py-4 bg-white mb-2">
        <h2 className="text-sm font-semibold text-gray-600 mb-3">
          Pilih Metode Pembayaran
        </h2>
        <div className="space-y-3">
          {paymentMethods.map((method) => {
            const Icon = method.icon;
            return (
              <button
                key={method.id}
                onClick={() => setSelectedMethod(method.id)}
                disabled={!method.available}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                  selectedMethod === method.id
                    ? 'border-[#FF6B35] bg-orange-50'
                    : 'border-gray-200 hover:border-gray-300'
                } ${!method.available ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <div className="p-3 bg-white rounded-lg shadow-sm">
                  <Icon
                    className={`w-6 h-6 ${
                      selectedMethod === method.id
                        ? 'text-[#FF6B35]'
                        : 'text-gray-600'
                    }`}
                  />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-gray-900">{method.name}</p>
                  <p className="text-sm text-gray-500">{method.description}</p>
                </div>
                {selectedMethod === method.id && (
                  <div className="w-6 h-6 bg-[#FF6B35] rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Summary */}
      <div className="px-4 py-4 bg-white mb-2">
        <h2 className="text-sm font-semibold text-gray-600 mb-3">
          Rincian Harga
        </h2>
        <div className="space-y-2 mb-3">
          <div className="flex items-center justify-between text-gray-700">
            <span>Harga Booking</span>
            <span>{formatPrice(bookingDetails.price)}</span>
          </div>
          <div className="flex items-center justify-between text-gray-700">
            <span>Biaya Admin</span>
            <span className="text-green-600">Gratis</span>
          </div>
        </div>
        <div className="pt-3 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-gray-900">Total Pembayaran</span>
            <span className="text-xl font-bold text-[#FF6B35]">
              {formatPrice(bookingDetails.price)}
            </span>
          </div>
        </div>
      </div>

      {/* Payment Button */}
      <div className="sticky bottom-0 bg-white border-t border-gray-200 px-4 py-4">
        <button
          onClick={handlePayment}
          disabled={!selectedMethod || processing}
          className={`w-full py-4 rounded-xl font-semibold transition-all ${
            !selectedMethod || processing
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-[#FF6B35] text-white hover:bg-[#ff5c26] shadow-lg hover:shadow-xl'
          }`}
        >
          {processing ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
              <span>Memproses Pembayaran...</span>
            </div>
          ) : (
            `Bayar ${formatPrice(bookingDetails.price)}`
          )}
        </button>
        <p className="text-xs text-gray-500 text-center mt-3">
          Dengan melanjutkan, Anda menyetujui Syarat & Ketentuan kami
        </p>
      </div>

      {/* Success Confirmation Modal */}
      {showConfirmation && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-6 max-w-sm w-full animate-in zoom-in">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
                Pembayaran Berhasil!
              </h3>
              <p className="text-gray-600 text-center mb-4">
                Booking Anda telah dikonfirmasi
              </p>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                <div className="w-2 h-2 bg-[#FF6B35] rounded-full animate-pulse" />
                <span>Mengalihkan ke e-ticket...</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
