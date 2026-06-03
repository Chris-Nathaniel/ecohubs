import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Screen, User, Pickup, Voucher } from './types';

// Importing Screens
import MasukScreen from './components/MasukScreen';
import DaftarScreen from './components/DaftarScreen';
import BerandaScreen from './components/BerandaScreen';
import PermintaanScreen from './components/PermintaanScreen';
import VoucherScreen from './components/VoucherScreen';
import KeanggotaanScreen from './components/KeanggotaanScreen';
import PelacakanScreen from './components/PelacakanScreen';
import ProfilScreen from './components/ProfilScreen';
import RiwayatScreen from './components/RiwayatScreen';
import PergantianProfilScreen from './components/PergantianProfilScreen';

// Initial Mock Vouchers list
const INITIAL_VOUCHERS: Voucher[] = [
  {
    id: 'v_alfamart',
    title: 'Voucher Belanja Alfamart Rp 25.000',
    provider: 'Alfamart Indonesia',
    pointCost: 2500,
    valueDescription: 'Rp 25.000',
    category: 'Belanja',
    imagePlaceholderColor: 'bg-red-500'
  },
  {
    id: 'v_gopay',
    title: 'Saldo Dompet Digital GoPay Rp 10.000',
    provider: 'GoTo Financial',
    pointCost: 1000,
    valueDescription: 'Rp 10.000',
    category: 'Sembako',
    imagePlaceholderColor: 'bg-emerald-500'
  },
  {
    id: 'v_pln',
    title: 'Token Listrik PLN Murah Rp 50.000',
    provider: 'PT PLN (Persero)',
    pointCost: 5000,
    valueDescription: 'Rp 50.000',
    category: 'Listrik / PLN',
    imagePlaceholderColor: 'bg-yellow-500'
  },
  {
    id: 'v_telkomsel',
    title: 'Pulsa Telkomsel Inject Rp 20.000',
    provider: 'Telkomsel Indonesia',
    pointCost: 2000,
    valueDescription: 'Rp 20.000',
    category: 'Transportasi',
    imagePlaceholderColor: 'bg-red-600'
  },
  {
    id: 'v_grab',
    title: 'Diskon GrabCar Ride Rp 15.000',
    provider: 'Grab Indonesia',
    pointCost: 1500,
    valueDescription: 'Rp 15.000',
    category: 'Transportasi',
    imagePlaceholderColor: 'bg-green-600'
  }
];

// Initial preloaded pickup ticket #9284 as specified in the wireframe maps and lists
const INITIAL_PICKUPS: Pickup[] = [
  {
    id: '9284',
    wasteTypes: ['Plastik', 'Kertas/Kardus'],
    weightEstimate: 12,
    pointsEarned: 450,
    rupiahEarned: 90000,
    status: 'Dalam Perjalanan',
    address: 'Jl. Jenderal Sudirman No. Kav 21, Jakarta Selatan, DKI Jakarta',
    dateTime: 'Hari ini, 12:00 - 14:00',
    etaMinutes: 8,
    driverName: 'Alex Johnson',
    driverRating: 4.9,
    vehicleNo: 'B 42 ECO',
    vehicleType: 'Truk Listrik #42'
  },
  {
    id: '7840',
    wasteTypes: ['Plastik', 'Kertas/Kardus'],
    weightEstimate: 18,
    pointsEarned: 360,
    rupiahEarned: 72000,
    status: 'Selesai',
    address: 'Jl. Jenderal Sudirman No. Kav 21, Jakarta Selatan, DKI Jakarta',
    dateTime: '25 Mei 2026, 10:00 - 12:00',
    etaMinutes: 0,
    driverName: 'Alex Johnson',
    driverRating: 4.9,
    vehicleNo: 'B 42 ECO',
    vehicleType: 'Truk Listrik #42'
  },
  {
    id: '5112',
    wasteTypes: ['Kaca', 'Logam'],
    weightEstimate: 24,
    pointsEarned: 648,
    rupiahEarned: 129600,
    status: 'Selesai',
    address: 'Jl. Menteng Raya No. 42, Jakarta Pusat, DKI Jakarta',
    dateTime: '18 Mei 2026, 14:00 - 16:00',
    etaMinutes: 0,
    driverName: 'Andi Wijaya',
    driverRating: 4.8,
    vehicleNo: 'B 88 RE',
    vehicleType: 'Mobil Pick Up Box'
  }
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('masuk');
  const [user, setUser] = useState<User>({
    name: 'Alex Johnson',
    email: 'kenzen018@gmail.com',
    phone: '+62 821 5555 1212',
    points: 12450, // Proud 12,450 points on start!
    rupiah: 249000, // Separate cash balance Rp 249.000
    packageType: 'Gratis'
  });
  const [pickups, setPickups] = useState<Pickup[]>(INITIAL_PICKUPS);
  const [selectedPickupId, setSelectedPickupId] = useState<string>('9284');
  const [vouchers, setVouchers] = useState<Voucher[]>(INITIAL_VOUCHERS);

  // Screen transition config mapping
  const getPageTransition = (screen: Screen) => {
    switch (screen) {
      case 'masuk':
      case 'daftar':
        return {
          initial: { opacity: 0, scale: 0.98 },
          animate: { opacity: 1, scale: 1 },
          exit: { opacity: 0, scale: 0.98 },
          transition: { duration: 0.25, ease: 'easeInOut' }
        };
      case 'permintaan':
        return {
          initial: { opacity: 0, y: 15 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: 15 },
          transition: { duration: 0.3, ease: 'easeOut' } // slide_up
        };
      case 'pelacakan':
      case 'voucher':
      case 'keanggotaan':
        return {
          initial: { opacity: 0, x: 10 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: -10 },
          transition: { duration: 0.2, ease: 'easeInOut' }
        };
      default:
        return {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
          transition: { duration: 0.15 }
        };
    }
  };

  const handleUpdateUser = (userData: Partial<User>) => {
    setUser(prev => ({ ...prev, ...userData }));
  };

  const handleCreatePickup = (newPickupData: Omit<Pickup, 'id'>) => {
    const newId = String(Math.floor(1000 + Math.random() * 9000));
    const newPickup: Pickup = {
      ...newPickupData,
      id: newId
    };
    setPickups(prev => [newPickup, ...prev]);
    setSelectedPickupId(newId);
  };

  const handleRedeemVoucher = (voucherId: string) => {
    setVouchers(prev => prev.map(v => 
      v.id === voucherId 
        ? { ...v, isRedeemed: true, code: `ECO-ALFA-${Math.floor(1000 + Math.random() * 9000)}` } 
        : v
    ));
  };

  const handleCompletePickup = (id: string) => {
    setPickups(prev => prev.map(p => p.id === id ? { ...p, status: 'Selesai' } : p));
  };

  const activeTransitionConfig = getPageTransition(currentScreen);

  return (
    <div className="w-full min-h-screen bg-bg-eco flex justify-center items-start shadow-inner">
      
      {/* Wrapper to perfectly simulate an elegant premium high-end mobile frame or fluid width container */}
      <div className="w-full max-w-md min-h-screen bg-bg-eco relative flex flex-col shadow-2xl overflow-hidden border-x border-slate-200/50">
        
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={activeTransitionConfig.initial}
            animate={activeTransitionConfig.animate}
            exit={activeTransitionConfig.exit}
            transition={activeTransitionConfig.transition}
            className="flex-1 flex flex-col"
          >
            {currentScreen === 'masuk' && (
              <MasukScreen 
                onNavigate={setCurrentScreen} 
                user={user}
                onUpdateUser={handleUpdateUser}
              />
            )}

            {currentScreen === 'daftar' && (
              <DaftarScreen 
                onNavigate={setCurrentScreen} 
                user={user}
                onUpdateUser={handleUpdateUser}
              />
            )}

            {currentScreen === 'beranda' && (
              <BerandaScreen 
                onNavigate={setCurrentScreen} 
                user={user}
                onUpdateUser={handleUpdateUser}
                pickups={pickups}
                selectedPickupId={selectedPickupId}
                onSelectPickup={setSelectedPickupId}
              />
            )}

            {currentScreen === 'permintaan' && (
              <PermintaanScreen 
                onNavigate={setCurrentScreen} 
                onCreatePickup={handleCreatePickup}
              />
            )}

            {currentScreen === 'voucher' && (
              <VoucherScreen 
                onNavigate={setCurrentScreen} 
                user={user}
                onUpdateUser={handleUpdateUser}
                vouchers={vouchers}
                onRedeemVoucher={handleRedeemVoucher}
              />
            )}

            {currentScreen === 'keanggotaan' && (
              <KeanggotaanScreen 
                onNavigate={setCurrentScreen} 
                user={user}
                onUpdateUser={handleUpdateUser}
              />
            )}

            {currentScreen === 'profil' && (
              <ProfilScreen 
                onNavigate={setCurrentScreen} 
                user={user}
                onUpdateUser={handleUpdateUser}
              />
            )}

            {currentScreen === 'riwayat' && (
              <RiwayatScreen 
                onNavigate={setCurrentScreen} 
                pickups={pickups}
                user={user}
              />
            )}

            {currentScreen === 'pelacakan' && (
              <PelacakanScreen 
                onNavigate={setCurrentScreen} 
                user={user}
                onUpdateUser={handleUpdateUser}
                pickups={pickups}
                selectedPickupId={selectedPickupId}
                onCompletePickup={handleCompletePickup}
              />
            )}

            {currentScreen === 'pergantian_profil' && (
              <PergantianProfilScreen 
                onNavigate={setCurrentScreen} 
                user={user}
                onUpdateUser={handleUpdateUser}
              />
            )}
          </motion.div>
        </AnimatePresence>

      </div>
    </div>
  );
}
