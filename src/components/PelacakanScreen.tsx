import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MessageSquare, 
  MapPin, 
  Navigation, 
  Trash2, 
  Award, 
  Star, 
  ZoomIn, 
  ZoomOut, 
  Locate, 
  CheckCircle,
  Clock,
  Home,
  User,
  Ticket
} from 'lucide-react';
import { Screen, Pickup, User as UserType } from '../types';
import BottomNavigation from './BottomNavigation';

interface PelacakanScreenProps {
  onNavigate: (target: Screen) => void;
  user: UserType;
  onUpdateUser: (userData: Partial<UserType>) => void;
  pickups: Pickup[];
  selectedPickupId: string;
  onCompletePickup?: (id: string) => void;
}

export default function PelacakanScreen({ 
  onNavigate, 
  user, 
  onUpdateUser, 
  pickups,
  selectedPickupId,
  onCompletePickup
}: PelacakanScreenProps) {
  
  const activePickup = pickups.find(p => p.id === selectedPickupId) || pickups[0];
  
  // Real-time ETA ticking simulation
  const [eta, setEta] = useState(activePickup.etaMinutes);
  const [zoomLevel, setZoomLevel] = useState(14);
  const [statusMessage, setStatusMessage] = useState('Driver sedang dalam perjalanan');
  const [simCompleted, setSimCompleted] = useState(false);

  // Driver location interpolation coordinates for vector map animation
  const [driverPos, setDriverPos] = useState({ x: 55, y: 35 });

  useEffect(() => {
    const interval = setInterval(() => {
      setEta((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setStatusMessage('Driver telah sampai di lokasi Anda');
          setDriverPos({ x: 33, y: 50 }); // exactly at User Marker
          return 0;
        }
        
        // Simulating the truck closing in on the user's coordinates on vector map
        setDriverPos(current => {
          const targetX = 33; // user is at 33
          const targetY = 50; // user is at 50
          return {
            x: current.x - (current.x - targetX) * 0.15,
            y: current.y - (current.y - targetY) * 0.15
          };
        });

        return prev - 1;
      });
    }, 12000); // ticked down

    return () => clearInterval(interval);
  }, [selectedPickupId]);

  const handleCompletePickup = () => {
    // Complete and add points + rupiah to the user balance simultaneously!
    const rewardPoints = activePickup.pointsEarned;
    const rewardRupiah = activePickup.rupiahEarned || (rewardPoints * 200);

    onUpdateUser({ 
      points: user.points + rewardPoints,
      rupiah: user.rupiah + rewardRupiah
    });

    if (onCompletePickup) {
      onCompletePickup(activePickup.id);
    }

    setSimCompleted(true);
    alert(`Penjemputan Selesai!\n\nAnda sukses mendaur ulang sampah Anda dan mengantongi:\n🎉 +${rewardPoints.toLocaleString('id-ID')} Poin\n💵 +Rp ${rewardRupiah.toLocaleString('id-ID')} Uang Tunai.`);
    onNavigate('riwayat');
  };

  const handleCallDriver = () => {
    alert(`Menghubungi driver ${activePickup.driverName} (${activePickup.vehicleType}) di +62 811-9284-4242...`);
  };

  const handleMessageDriver = () => {
    const msg = prompt(`Kirim pesan ke ${activePickup.driverName}:`, "Saya sudah menyiapkan tumpukan plastik dan kardus di depan pagar rumah.");
    if (msg) {
      alert(`Pesan terkirim ke driver: "${msg}"`);
    }
  };

  return (
    <div id="pelacakan_screen_container" className="min-h-screen bg-bg-eco flex flex-col justify-between pb-24 relative overflow-hidden font-sans">
      
      {/* Upper header */}
      <div>
        <header id="pelacakan_header" className="sticky top-0 bg-white/95 backdrop-blur border-b border-slate-100 px-5 py-4 flex items-center justify-between z-10">
          
          {/* Target for xpath: `//button[@aria-label='Go back']` */}
          <button 
            aria-label="Go back"
            onClick={() => onNavigate('beranda')}
            className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 text-ink-dark hover:text-primary flex items-center justify-center transition cursor-pointer"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <h1 className="font-extrabold text-sm tracking-tight text-ink-dark">EcoHubs</h1>
          
          <div className="w-8 h-8 rounded-full bg-primary/25 text-primary text-xs flex items-center justify-center font-bold">
            AJ
          </div>
        </header>

        {/* ETA & Status Card Overlay */}
        <div className="px-5 mt-4">
          <div className="bg-white/95 backdrop-blur-md border border-slate-150 rounded-2xl p-4 shadow-sm flex justify-between items-center relative overflow-hidden">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse shrink-0" />
              <div>
                <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">Status Penjemputan</p>
                <h2 className="text-xs font-extrabold text-ink-dark mt-0.5 leading-tight">{statusMessage}</h2>
              </div>
            </div>

            <div className="border-l border-slate-100 pl-4 text-right shrink-0">
              <span className="text-[9px] text-on-surface-variant uppercase tracking-widest font-bold">ETA</span>
              <p className="text-xl font-black font-display text-primary leading-tight flex items-baseline justify-end gap-0.5 mt-0.5">
                {eta} <span className="text-[9px] font-sans font-bold">min</span>
              </p>
            </div>
          </div>
        </div>

        {/* Live Vector Gps Map Simulation with Driver Marker */}
        <section className="px-5 mt-4 relative">
          <div className="w-full h-80 bg-slate-50 border border-slate-150 rounded-2xl overflow-hidden relative shadow-inner">
            
            {/* Street/Grid background map */}
            <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#10854820_1px,transparent_1px),linear-gradient(to_bottom,#10854820_1px,transparent_1px)] bg-[size:28px_28px]" />
            
            {/* Vector Roads */}
            <svg className="absolute inset-0 w-full h-full text-slate-200 stroke-current opacity-80" fill="none" strokeWidth="6" strokeLinecap="round">
              <path d="M 0,110 L 400,110" />
              <path d="M 120,0 L 120,400" strokeWidth="8" />
              <path d="M 0,250 L 400,250" />
              <path d="M 280,0 L 280,400" />
              <path d="M 120,110 C 120,200 280,200 280,250" stroke="#cbd5e1" strokeWidth="5" />
            </svg>

            {/* Simulated Points of Interest (Pois) */}
            <div className="absolute top-8 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-emerald-50 border border-emerald-100 rounded-full px-2.5 py-1 text-[8px] font-extrabold text-primary shadow-sm">
              <MapPin className="h-2.5 w-2.5" />
              <span>EcoHubs Menteng Center</span>
            </div>

            {/* Static route path (Green dotted line) */}
            <svg className="absolute inset-0 w-full h-full text-primary/40 stroke-current" fill="none" strokeWidth="3" strokeDasharray="5, 5">
              <path d="M 120,110 L 120,210 L 280,210 L 280,250" />
            </svg>

            {/* User Position Marker (Blue dot) */}
            <div className="absolute top-[50%] left-[33%] -translate-x-1/2 -translate-y-[13px] flex flex-col items-center z-10">
              <div className="relative">
                <div className="absolute -inset-2 bg-blue-500/25 rounded-full animate-ping" />
                <div className="w-5 h-5 rounded-full bg-[#0051d5] border-2 border-white flex items-center justify-center text-white shadow-lg">
                  <div className="w-2.5 h-2.5 bg-white rounded-full" />
                </div>
              </div>
              <span className="bg-[#0f172a] text-white font-black text-[8px] tracking-wide px-2 py-0.5 rounded shadow-md mt-1 border border-slate-700">
                Lokasi Anda
              </span>
            </div>

            {/* Moving Driver Truck Marker (Green Marker) */}
            <div 
              style={{ left: `${driverPos.x}%`, top: `${driverPos.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-all duration-1000 ease-out z-10"
            >
              <div className="relative">
                <div className="absolute -inset-2 bg-[#108548]/20 rounded-full animate-pulse" />
                <div className="w-7 h-7 rounded-full bg-primary text-white border-2 border-white flex items-center justify-center shadow-md">
                  <Navigation className="h-4 w-4 transform rotate-45 text-emerald-100 fill-current" />
                </div>
              </div>
              <span className="bg-primary text-white font-bold text-[8px] px-1.5 py-0.5 rounded shadow mt-1 whitespace-nowrap">
                {activePickup.driverName} ({eta > 0 ? `${eta}m` : 'Sampai'})
              </span>
            </div>

            {/* Map Action Controllers */}
            <div className="absolute right-3.5 top-3.5 flex flex-col gap-2 z-10">
              <button onClick={() => setZoomLevel(prev => Math.min(18, prev + 1))} className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-ink-dark flex items-center justify-center hover:bg-slate-50 shadow-sm active:scale-90">
                <ZoomIn className="h-4.5 w-4.5" />
              </button>
              <button onClick={() => setZoomLevel(prev => Math.max(10, prev - 1))} className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-ink-dark flex items-center justify-center hover:bg-slate-50 shadow-sm active:scale-90">
                <ZoomOut className="h-4.5 w-4.5" />
              </button>
              <button onClick={() => { setDriverPos({ x: 55, y: 35 }); setEta(8); setStatusMessage('Driver sedang dalam perjalanan'); }} className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-primary flex items-center justify-center hover:bg-[#ebf5ee] shadow-sm active:scale-90" title="Simulasikan Ulang Pelacakan">
                <Locate className="h-4.5 w-4.5 animate-pulse" />
              </button>
            </div>

          </div>
        </section>

        {/* Lower driver summary card */}
        <section className="px-5 mt-4">
          <div className="bg-white border border-slate-150 rounded-2xl p-4 shadow-sm space-y-4">
            
            {/* Driver Profile row */}
            <div className="flex gap-3 justify-between items-start pb-3 border-b border-slate-50">
              <div className="flex gap-3 items-center">
                <img 
                  className="w-11 h-11 rounded-full border border-slate-200 object-cover" 
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150" 
                  alt="Driver Avatar" 
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h3 className="font-extrabold text-xs text-ink-dark leading-tight">{activePickup.driverName}</h3>
                  
                  <div className="flex items-center gap-2 mt-1">
                    <span className="bg-primary/10 text-primary text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                      Driver Tingkat 4
                    </span>
                    <span className="text-[9px] text-on-surface-variant font-semibold flex items-center gap-0.5">
                      <Star className="h-3 w-3 fill-warning-amber text-warning-amber" /> {activePickup.driverRating}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <p className="text-[9px] text-on-surface-variant font-semibold uppercase tracking-wider">KENDARAAN</p>
                <p className="text-xs font-black text-ink-dark mt-0.5">{activePickup.vehicleType}</p>
                <p className="text-[9.5px] font-mono font-bold text-primary tracking-tight mt-0.5">{activePickup.vehicleNo}</p>
              </div>
            </div>

            {/* Waste type and earning info boxes split */}
            <div className="grid grid-cols-2 gap-3 pb-1">
              {/* Box 1 */}
              <div className="bg-slate-50/60 border border-slate-100 p-3 rounded-xl flex gap-2.5 items-center">
                <div className="w-8 h-8 rounded-full bg-[#ebf5ee] text-primary flex items-center justify-center shrink-0">
                  <Trash2 className="h-4.5 w-4.5" />
                </div>
                <div>
                  <span className="text-[8px] text-on-surface-variant uppercase tracking-wider font-bold">Jenis Sampah</span>
                  <p className="text-xs font-extrabold text-ink-dark mt-0.5 block truncate max-w-[100px]">{activePickup.wasteTypes.join(', ')}</p>
                </div>
              </div>

              {/* Box 2 */}
              <div className="bg-slate-50/60 border border-slate-100 p-2.5 rounded-xl flex gap-1.5 items-center">
                <div className="w-7 h-7 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Award className="h-4.5 w-4.5" />
                </div>
                <div>
                  <span className="text-[8px] text-on-surface-variant uppercase tracking-wider font-bold">Pendapatan</span>
                  <p className="text-[10px] font-black text-[#0051d5] mt-0.5 leading-tight">+{activePickup.pointsEarned} Poin</p>
                  <p className="text-[10px] font-black text-emerald-700 leading-tight">+Rp {(activePickup.rupiahEarned || (activePickup.pointsEarned * 200)).toLocaleString('id-ID')}</p>
                </div>
              </div>
            </div>

            {/* Interactive Call Buttons */}
            <div className="flex gap-3 h-12 pt-1">
              <button
                onClick={handleCallDriver}
                className="flex-1 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold text-xs tracking-wide flex items-center justify-center gap-2 transition active:scale-95 shadow-md"
              >
                <Phone className="h-4 w-4" />
                <span>Hubungi Driver</span>
              </button>
              
              <button
                onClick={handleMessageDriver}
                className="w-12 border border-slate-200 hover:bg-slate-50 text-ink-dark rounded-xl flex items-center justify-center transition active:scale-95"
                title="Kirim pesan cepat"
              >
                <MessageSquare className="h-5 w-5" />
              </button>

              {eta === 0 && (
                <button
                  onClick={handleCompletePickup}
                  className="px-4 bg-[#0051d5] hover:bg-[#2563eb] text-white rounded-xl text-xs font-black transition flex items-center justify-center gap-1 shadow animate-bounce"
                >
                  <CheckCircle className="h-4 w-4" />
                  Selesai
                </button>
              )}
            </div>

          </div>
        </section>
      </div>

      {/* FIXED BOTTOM NAVIGATION BAR WITH RELEVANT XPATHS */}
      <BottomNavigation currentScreen="pelacakan" onNavigate={onNavigate} />

    </div>
  );
}
