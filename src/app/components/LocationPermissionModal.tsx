import { MapPin, X } from 'lucide-react';

interface LocationPermissionModalProps {
  onAccept: () => void;
  onDeny: () => void;
}

export default function LocationPermissionModal({ onAccept, onDeny }: LocationPermissionModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl animate-fadeIn">
        <div className="flex justify-between items-start mb-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FF6B35] to-[#ff8c5f] flex items-center justify-center">
            <MapPin className="w-6 h-6 text-white" />
          </div>
          <button
            onClick={onDeny}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2">
          Izinkan Akses Lokasi
        </h3>
        <p className="text-gray-600 mb-6">
          FitLoc memerlukan akses lokasi Anda untuk menampilkan venue fitness terdekat dan memberikan rekomendasi terbaik sesuai dengan lokasi Anda.
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={onAccept}
            className="w-full py-3 bg-gradient-to-r from-[#FF6B35] to-[#ff8c5f] text-white rounded-lg font-semibold hover:from-[#ff5c26] hover:to-[#ff7d50] transition-all shadow-lg"
          >
            Izinkan Akses Lokasi
          </button>
          <button
            onClick={onDeny}
            className="w-full py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
          >
            Tidak Sekarang
          </button>
        </div>

        <p className="text-xs text-gray-500 text-center mt-4">
          Anda dapat mengubah pengaturan ini kapan saja di menu Profile
        </p>
      </div>
    </div>
  );
}
