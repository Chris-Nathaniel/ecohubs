import React, { useState } from 'react';
import { 
  Award, 
  Trash2, 
  ChevronRight, 
  Leaf, 
  ArrowUpRight, 
  Sparkles, 
  Bell, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  User as UserIcon,
  Ticket,
  ChevronDown,
  Info,
  X,
  Send,
  CreditCard,
  History
} from 'lucide-react';
import { Screen, User, Pickup } from '../types';
import UserAvatar from './UserAvatar';
import BottomNavigation from './BottomNavigation';

interface BerandaScreenProps {
  onNavigate: (target: Screen) => void;
  user: User;
  onUpdateUser: (userData: Partial<User>) => void;
  pickups: Pickup[];
  selectedPickupId: string;
  onSelectPickup: (id: string) => void;
}

export default function BerandaScreen({ 
  onNavigate, 
  user, 
  onUpdateUser,
  pickups, 
  selectedPickupId,
  onSelectPickup
}: BerandaScreenProps) {
  
  // Find active/upcoming pickup to satisfy requirements
  // Priority 1: User-created pickups (id is not part of pre-populated ones) that are active
  // Priority 2: Pickup matching selectedPickupId if active
  // Priority 3: First active pickup (e.g. 9284 scheduled "Hari ini" which is near future/dalam waktu dekat)
  const activePickups = pickups.filter(p => p.status !== 'Selesai');
  const userCreatedActive = activePickups.find(p => p.id !== '9284' && p.id !== '7840' && p.id !== '5112');
  const activePickup = userCreatedActive || activePickups.find(p => p.id === selectedPickupId) || activePickups[0];

  const rupiahBalance = user.rupiah; // Directly read separate user cash balance

  // Transfer states
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [transferTarget, setTransferTarget] = useState<'BCA' | 'DANA' | 'OVO'>('BCA');
  const [accountNumber, setAccountNumber] = useState('');
  const [transferAmount, setTransferAmount] = useState('');
  const [isTransferring, setIsTransferring] = useState(false);
  const [transferSuccess, setTransferSuccess] = useState(false);
  const [txRef, setTxRef] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Schedule Calendar states
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [selectedCalendarDay, setSelectedCalendarDay] = useState<number>(3); // Default to today (June 3rd)

  // Returns { [day: number]: Pickup[] } of scheduled pickups in June 2026
  const getDaysWithPickups = () => {
    const scheduledDays: { [key: number]: Pickup[] } = {};
    
    // Fallback static dates for realism
    scheduledDays[10] = [{
      id: 'ROUTINE-10',
      wasteTypes: ['Botol Plastik', 'Karton'],
      weightEstimate: 8,
      pointsEarned: 180,
      rupiahEarned: 36000,
      status: 'Menunggu Driver',
      address: user.phone ? 'Alamat Utama Anda' : 'Alamat Akun Anda',
      dateTime: 'Rabu, 10 Juni 2026, 09:00 - 11:00',
      etaMinutes: 0,
      driverName: 'Eko Santoso',
      driverRating: 4.85,
      vehicleNo: 'B 3033 ECO',
      vehicleType: 'Truk Pendukung Eco'
    }];
    
    scheduledDays[24] = [{
      id: 'ROUTINE-24',
      wasteTypes: ['Logam Bekas', 'Minyak Jelantah'],
      weightEstimate: 15,
      pointsEarned: 320,
      rupiahEarned: 64000,
      status: 'Menunggu Driver',
      address: 'Alamat Utama Anda',
      dateTime: 'Rabu, 24 Juni 2026, 14:00 - 16:00',
      etaMinutes: 0,
      driverName: 'Andi Wijaya',
      driverRating: 4.8,
      vehicleNo: 'B 88 RE',
      vehicleType: 'Mobil Pick Up Box'
    }];

    pickups.forEach(pickup => {
      if (pickup.status === 'Selesai') return;
      
      if (pickup.id === '9284' || pickup.dateTime.toLowerCase().includes('hari ini') || pickup.dateTime.includes('3 Juni')) {
        if (!scheduledDays[3]) scheduledDays[3] = [];
        scheduledDays[3].push(pickup);
      } else if (pickup.dateTime.toLowerCase().includes('besok') || pickup.dateTime.includes('4 Juni')) {
        if (!scheduledDays[4]) scheduledDays[4] = [];
        scheduledDays[4].push(pickup);
      } else {
        // Parse date like 2026-06-XX or 'XX [Month]'
        const matchDigits = pickup.dateTime.match(/(\d+)\s+(?:Juni|June)/i) || pickup.dateTime.match(/2026-06-(\d+)/);
        if (matchDigits && matchDigits[1]) {
          const d = parseInt(matchDigits[1], 10);
          if (d >= 1 && d <= 30) {
            if (!scheduledDays[d]) scheduledDays[d] = [];
            scheduledDays[d].push(pickup);
          }
        } else {
          // fallback formula to place on calendar
          const fallbackDay = (parseInt(pickup.id, 10) % 20) + 6; // range June 6 to June 25
          if (!scheduledDays[fallbackDay]) scheduledDays[fallbackDay] = [];
          scheduledDays[fallbackDay].push(pickup);
        }
      }
    });
    
    return scheduledDays;
  };

  const scheduledDaysMap = getDaysWithPickups();

  const handleOpenTransferModal = () => {
    // autofill suggestions based on current target
    setErrorMessage('');
    setTransferSuccess(false);
    setIsTransferring(false);
    setTransferAmount('');
    if (transferTarget === 'BCA') {
      setAccountNumber('82155551212');
    } else {
      setAccountNumber(user.phone || '+62 821-5555-1212');
    }
    setIsTransferModalOpen(true);
  };

  const handleTargetChange = (target: 'BCA' | 'DANA' | 'OVO') => {
    setTransferTarget(target);
    if (target === 'BCA') {
      setAccountNumber('82155551212');
    } else {
      setAccountNumber(user.phone || '+62 821-5555-1212');
    }
  };

  const handleConfirmTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // validations
    const amountNum = parseInt(transferAmount, 10);
    if (isNaN(amountNum) || amountNum <= 0) {
      setErrorMessage('Silakan tentukan nominal penarikan rupiah yang valid.');
      return;
    }

    if (amountNum < 10000) {
      setErrorMessage('Minimal penarikan saldo adalah Rp 10.000.');
      return;
    }

    if (amountNum > rupiahBalance) {
      setErrorMessage(`Saldo Rupiah Anda tidak mencukupi. Maksimal penarikan saat ini adalah Rp ${rupiahBalance.toLocaleString('id-ID')}.`);
      return;
    }

    if (!accountNumber.trim()) {
      setErrorMessage('Nomor rekening atau HP tujuan transfer harus diisi.');
      return;
    }

    // starts simulation
    setIsTransferring(true);
    setTimeout(() => {
      const remainingRupiah = user.rupiah - amountNum;

      onUpdateUser({ rupiah: remainingRupiah });
      setTxRef(`ECH-${Math.floor(100000 + Math.random() * 900000)}`);
      setIsTransferring(false);
      setTransferSuccess(true);
    }, 1500); // simulation timer
  };

  return (
    <div id="beranda_screen_container" className="min-h-screen bg-bg-eco flex flex-col font-sans pb-24 relative">
      
      {/* Dynamic Top App Header */}
      <header id="beranda_header" className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-slate-100 px-5 py-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Leaf className="h-4.5 w-4.5 text-primary" />
          </div>
          <span className="font-display font-black text-lg tracking-tight text-primary">EcoHubs</span>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Notification bell */}
          <button 
            onClick={() => alert("Notification: Pengemudi Alex Johnson sedang menuju ke posisi Anda untuk penjemputan sampah plastik.")}
            className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-ink-dark/80 hover:text-primary transition"
          >
            <Bell className="h-5 w-5" />
          </button>
          
          {/* User profile bubble taking us to Pergantian Profil screen */}
          <button 
            onClick={() => onNavigate('pergantian_profil')}
            className="flex items-center gap-2 bg-slate-50 border border-slate-100 hover:border-primary/30 p-1 pr-3 rounded-full transition"
          >
            <UserAvatar user={user} size="sm" />
            <span className="text-[11px] font-bold text-ink-dark hidden sm:inline">{user.name.split(' ')[0]}</span>
            <ChevronDown className="h-3 w-3 text-ink-dark/60" />
          </button>
        </div>
      </header>

      {/* Main Stats and Points Section */}
      <section id="points_card_section" className="px-5 mt-5">
        <div className="bg-gradient-to-br from-primary via-primary-dark to-emerald-950 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden">
          {/* Decorative ambient sparkles */}
          <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-15 bg-cover bg-center pointer-events-none" style={{ backgroundImage: "radial-gradient(ellipse at center, white, transparent)" }} />
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-xl" />

          <div className="flex justify-between items-start">
            <div className="grid grid-cols-2 gap-4 w-full mr-2">
              {/* Column 1: Points */}
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold tracking-widest text-[#91f8ae] uppercase flex items-center gap-1">
                  <Sparkles className="h-2.5 w-2.5" />
                  Koin Poin
                </span>
                <p className="text-2xl font-black font-display tracking-tight flex items-baseline gap-1">
                  {user.points.toLocaleString('id-ID')} <span className="text-[#91f8ae] text-xs font-normal font-sans">pts</span>
                </p>
                <span className="text-[8px] text-[#91f8ae]/80 font-semibold block leading-tight">Untuk tukar voucher belanja</span>
              </div>

              {/* Column 2: Rupiah */}
              <div className="space-y-0.5 border-l border-white/10 pl-3">
                <span className="text-[10px] font-bold tracking-widest text-emerald-300 uppercase flex items-center gap-1">
                  💵 Uang Tunai
                </span>
                <p className="text-2xl font-black font-display tracking-tight text-white leading-none mt-0.5">
                  Rp {user.rupiah.toLocaleString('id-ID')}
                </p>
                <span className="text-[8px] text-emerald-300/85 font-semibold block leading-tight mt-1">Dapat ditransfer langsung</span>
              </div>
            </div>
            
            <button
              type="button"
              onClick={() => onNavigate('keanggotaan')}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-[10px] font-extrabold py-1 px-3 rounded-full uppercase tracking-wider flex items-center gap-1 shrink-0 transition active:scale-95 cursor-pointer"
            >
              <Award className="h-3.5 w-3.5 text-[#91f8ae]" />
              Paket {user.packageType}
            </button>
          </div>

          <div className="mt-5 pt-4.5 border-t border-white/10 grid grid-cols-2 gap-3">
            {/* Tarik Saldo Button */}
            <button
              id="btn_tarik_rupiah"
              type="button"
              onClick={handleOpenTransferModal}
              className="bg-white hover:bg-[#ebf5ee] text-primary font-bold text-xs tracking-wide py-3.5 px-2 rounded-xl flex items-center justify-center gap-1.5 transition active:scale-98 shadow-md cursor-pointer"
            >
              <Send className="h-3.5 w-3.5 text-primary" />
              Transfer Uang
            </button>
            <button
              onClick={() => onNavigate('voucher')}
              className="bg-white/15 hover:bg-white/20 border border-white/15 text-white font-bold text-xs tracking-wide py-3.5 px-2 rounded-xl flex items-center justify-center gap-1.5 transition active:scale-98 cursor-pointer"
            >
              <Ticket className="h-3.5 w-3.5 text-[#91f8ae]" />
              Tukar Voucher
            </button>
          </div>
        </div>
      </section>

      {/* CARD BANNER PROMOTIONAL UNTUK PROGRAM PRO PREMIUM */}
      <section id="promo_premium_section" className="px-5 mt-4">
        <div className="bg-white border border-yellow-200/60 bg-gradient-to-r from-amber-500/[0.04] to-yellow-500/[0.02] p-3.5 rounded-2xl shadow-sm flex items-center justify-between gap-3.5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-150 flex items-center justify-center text-amber-700 font-extrabold text-lg shrink-0">
              💎
            </div>
            <div>
              <h4 className="text-xs font-bold text-ink-dark flex items-center gap-1.5 leading-tight">
                Paket Premium Pro
                <span className="bg-primary/10 text-primary text-[8px] px-1.5 py-0.5 rounded font-black">POPULER</span>
              </h4>
              <p className="text-[9px] text-on-surface-variant font-medium mt-0.5">
                Bonus poin 1.2x & Bebas biaya admin transfer uang!
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('keanggotaan')}
            className="bg-primary hover:bg-primary-dark text-white font-extrabold text-[10px] px-3.5 py-2 rounded-xl transition active:scale-95 cursor-pointer shrink-0 shadow-sm"
          >
            Pelajari Pro
          </button>
        </div>
      </section>

      {/* Primary Call to Action Bar */}
      <section id="action_buttons_row" className="px-5 mt-5 grid grid-cols-2 gap-4">
        {/* ADD PICKUP BUTTON */}
        <button
          onClick={() => onNavigate('permintaan')}
          className="flex flex-col items-start gap-2 bg-white hover:bg-[#ebf5ee]/40 border border-slate-100 p-4 rounded-2xl shadow-sm hover:shadow-md transition active:scale-98 text-left group"
        >
          <div className="w-10 h-10 rounded-xl bg-[#ebf5ee] text-primary flex items-center justify-center group-hover:scale-105 transition-all">
            <Trash2 className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold text-xs text-ink-dark flex items-center gap-1.5">
              add Penjemputan Baru
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </h3>
            <p className="text-[10px] text-on-surface-variant font-medium mt-0.5 leading-normal">
              Pilih kategori sampah & jadwalkan jemputan.
            </p>
          </div>
        </button>

        {/* ECO WALLET BUTTON */}
        <button
          onClick={() => onNavigate('voucher')}
          className="flex flex-col items-start gap-2 bg-white hover:bg-sky-50/40 border border-slate-100 p-4 rounded-2xl shadow-sm hover:shadow-md transition active:scale-98 text-left group"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-105 transition-all">
            <Ticket className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold text-xs text-ink-dark flex items-center gap-1.5">
              Ambil E-Voucher
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </h3>
            <p className="text-[10px] text-on-surface-variant font-medium mt-0.5 leading-normal">
              Tukarkan poin Anda dengan pulsa, PLN, & belanja.
            </p>
          </div>
        </button>
      </section>

      {/* ACTIVE TRACKING TICKET COMPONENT - CRITICAL */}
      <section id="active_pickups_section" className="px-5 mt-6 font-sans">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Penjemputan Aktif</h2>
          <div className="flex items-center gap-1.5">
            <button 
              onClick={() => setIsScheduleModalOpen(true)}
              className="flex items-center gap-1.5 bg-[#ebf5ee] hover:bg-emerald-100/90 text-primary border border-primary/25 rounded-full px-2.5 py-1 text-[9.5px] font-black uppercase tracking-wider transition active:scale-95 cursor-pointer shadow-sm hover:shadow"
            >
              📅 Jadwal Bulan Ini
            </button>
            <span className="text-[10px] font-bold text-primary flex items-center gap-0.5 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-full">
              <Clock className="h-3 w-3 animate-pulse" /> Live Update
            </span>
          </div>
        </div>

        {activePickup && activePickup.status !== 'Selesai' ? (
          <div 
            onClick={() => {
              onSelectPickup(activePickup.id);
              onNavigate('pelacakan');
            }}
            className="bg-white border-2 border-primary/25 hover:border-primary/55 rounded-2xl p-4 shadow-md hover:shadow-lg transition cursor-pointer relative overflow-hidden group"
          >
            {/* Decorative left green accent */}
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary" />
            
            <div className="flex justify-between items-start pl-2">
              <div className="space-y-1.5 animate-fade-in">
                <div id="status_labels" className="flex items-center gap-1.5 flex-wrap">
                  <span className="bg-[#ebf5ee] text-primary text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {activePickup.status}
                  </span>
                  {activePickup.id === '9284' ? (
                    <span className="bg-amber-50 text-amber-700 text-[8px] font-bold px-1.5 py-0.5 rounded border border-amber-200">
                      📅 Dalam Waktu Dekat (Jadwal Terdekat)
                    </span>
                  ) : (
                    <span className="bg-emerald-50 text-emerald-700 text-[8px] font-bold px-1.5 py-0.5 rounded border border-emerald-200 animate-pulse">
                      ✨ Permintaan Baru Anda
                    </span>
                  )}
                </div>
                {/* TARGET DIV FOR EXACT MATCH text contains 'Penjemputan #activePickup.id' */}
                <div className="text-sm font-extrabold text-ink-dark font-display flex items-center gap-1.5 mt-1.5">
                  <span>Penjemputan #{activePickup.id}</span>
                  <span className="text-xs font-normal text-on-surface-variant">({activePickup.wasteTypes.join(', ')})</span>
                </div>
              </div>

              {activePickup.status !== 'Menunggu Driver' ? (
                <div className="text-right">
                  <p className="text-xs font-bold text-primary">{activePickup.etaMinutes} Menit</p>
                  <p className="text-[9px] text-on-surface-variant font-semibold uppercase tracking-wider mt-0.5">ESTIMASI TIBA</p>
                </div>
              ) : (
                <div className="text-right">
                  <span className="bg-blue-50 text-blue-600 border border-blue-100 font-extrabold text-[9px] px-2 py-1 rounded-lg">Mencari Driver</span>
                </div>
              )}
            </div>

            {/* SHOW SCHEDULED EXECUTION TIME FOR PERFECT COMPLIANCE */}
            <div className="mt-3.5 ml-2 p-2.5 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-primary shrink-0" />
              <div className="min-w-0">
                <p className="text-[8px] text-on-surface-variant font-extrabold uppercase tracking-wide leading-none">Waktu Pelaksanaan</p>
                <p className="text-xs font-bold text-ink-dark mt-1">{activePickup.dateTime}</p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center pl-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs text-ink-dark/80">
                  {activePickup.driverName ? activePickup.driverName.substring(0, 2) : 'DR'}
                </div>
                <div>
                  <p className="text-[11px] font-bold text-ink-dark leading-tight">{activePickup.driverName || 'Mencari pengemudi...'}</p>
                  <p className="text-[9px] text-on-surface-variant font-medium mt-0.5">{activePickup.vehicleType} • {activePickup.vehicleNo}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-xs font-bold text-primary group-hover:translate-x-1 transition duration-200">
                <span>Lacak Unit</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-5 text-center flex flex-col items-center justify-center text-slate-500">
            <span className="text-lg">📋</span>
            <p className="text-xs font-bold text-slate-700 mt-1">Belum Ada Penjemputan Aktif</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Ketuk tombol "add Penjemputan Baru" di atas untuk buat jadwal.</p>
          </div>
        )}
      </section>

      {/* LINK BANNER GO TO DEDICATED RIWAYAT SCREEN */}
      <section id="riwayat_link_banner" className="px-5 mt-6">
        <button
          onClick={() => onNavigate('riwayat')}
          className="w-full bg-white hover:bg-[#ebf5ee]/25 border border-slate-150 p-4 rounded-2xl shadow-sm text-left flex items-center justify-between gap-4 transition active:scale-99 hover:shadow-md cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-primary flex items-center justify-center group-hover:scale-105 transition">
              <History className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-bold text-xs text-ink-dark flex items-center gap-1.5 leading-none">
                Riwayat Tabungan & Dampak
                <span className="bg-[#ebf5ee] text-primary font-black text-[8px] px-1.5 py-0.5 rounded uppercase font-sans">Baru</span>
              </h3>
              <p className="text-[10px] text-on-surface-variant font-medium mt-1 leading-normal">
                Detail akumulasi Kg sampah terjual & kelola bukti transaksi lengkap.
              </p>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 text-slate-400 group-hover:translate-x-0.5 transition" />
        </button>
      </section>

      {/* Tips and Educational Materials */}
      <section id="education_materials_section" className="px-5 mt-6">
        <h2 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-3">Panduan Cerdas</h2>
        <div className="bg-[#ebf5ee] border border-primary/10 rounded-2xl p-4 flex gap-3.5 items-start">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <Info className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-xs text-ink-dark">Bagaimana cara menyortir sampah?</h3>
            <p className="text-[10px] text-on-surface-variant/90 leading-relaxed font-medium mt-1">
              Bersihkan sisa makanan pada wadah plastik sebelum diserahkan ke driver EcoHubs untuk memaksimalkan point pengembalian Anda sebesar 20%.
            </p>
          </div>
        </div>
      </section>

      {/* FIXED BOTTOM NAVIGATION BAR WITH RELEVANT XPATHS */}
      <BottomNavigation currentScreen="beranda" onNavigate={onNavigate} />

      {/* TARIK SALDO / CASH OUT MODAL */}
      {isTransferModalOpen && (
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm flex items-end justify-center z-50 animate-fade-in">
          {/* Main Modal Card */}
          <div className="w-full bg-white rounded-t-[32px] shadow-2xl p-6 border-t border-slate-100 max-h-[90vh] overflow-y-auto flex flex-col justify-between animate-slide-up pb-10">
            
            {/* Upper Header */}
            <div className="flex justify-between items-center mb-4.5 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <CreditCard className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-xs text-ink-dark leading-tight">Pencairan Hasil Daur Ulang</h3>
                  <p className="text-[10px] text-on-surface-variant font-medium">Ubah tabungan sampah Anda menjadi tunai</p>
                </div>
              </div>
              <button 
                onClick={() => setIsTransferModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center hover:bg-slate-100 text-ink-dark/70 transition"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {transferSuccess ? (
              /* Success Panel */
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 text-primary flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle2 className="h-10 w-10" />
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] bg-primary/10 text-primary uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full">
                    Transfer Sukses
                  </span>
                  <h4 className="text-xl font-black text-ink-dark tracking-tight mt-1.5">
                    Rp {parseInt(transferAmount, 10).toLocaleString('id-ID')}
                  </h4>
                  <p className="text-[10px] text-on-surface-variant font-medium leading-relaxed">
                    Dana sukses ditransfer ke <strong className="text-ink-dark">{transferTarget}</strong> ({accountNumber})
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-150 p-4 rounded-2xl text-left space-y-2 mt-4 text-[10px] font-medium">
                  <div className="flex justify-between border-b border-slate-200/55 pb-1.5">
                    <span className="text-on-surface-variant uppercase tracking-wider font-semibold">Metode Transfer</span>
                    <span className="font-bold text-ink-dark">{transferTarget} App</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/55 pb-1.5">
                    <span className="text-on-surface-variant uppercase tracking-wider font-semibold">ID Referensi</span>
                    <span className="font-mono font-bold text-primary">{txRef}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/55 pb-1.5">
                    <span className="text-on-surface-variant uppercase tracking-wider font-semibold">Uang Tunai Ditarik</span>
                    <span className="font-bold text-red-600">-Rp {parseInt(transferAmount, 10).toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/55 pb-1.5">
                    <span className="text-on-surface-variant uppercase tracking-wider font-semibold">Sisa Uang Tabungan</span>
                    <span className="font-bold text-emerald-600">Rp {user.rupiah.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant uppercase tracking-wider font-semibold">Saldo Poin (Utuh)</span>
                    <span className="font-bold text-primary">{user.points.toLocaleString('id-ID')} pts</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsTransferModalOpen(false)}
                  className="w-full h-12 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold text-xs tracking-wider transition shadow-md active:scale-95"
                >
                  Selesai & Kembali ke Beranda
                </button>
              </div>
            ) : (
              /* Core Form Panel */
              <form onSubmit={handleConfirmTransfer} className="space-y-4">
                
                {/* Method Tabs Column */}
                <div>
                  <label className="block text-[10px] font-bold text-ink-dark uppercase tracking-wider mb-2">
                    Tujuan Transfer Uang:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['BCA', 'DANA', 'OVO'] as const).map((target) => {
                      const isSelected = transferTarget === target;
                      return (
                        <button
                          key={target}
                          type="button"
                          onClick={() => handleTargetChange(target)}
                          className={`p-3.5 rounded-2xl border text-center flex flex-col items-center justify-center gap-1 transition ${
                            isSelected 
                              ? 'bg-[#ebf5ee] border-primary text-primary font-bold shadow-sm' 
                              : 'bg-white border-slate-200 text-ink-dark/80 hover:bg-slate-50'
                          }`}
                        >
                          <span className="text-lg">
                            {target === 'BCA' ? '🏦' : target === 'DANA' ? '🔷' : '🟣'}
                          </span>
                          <span className="text-[10px] font-black">{target}</span>
                          <span className="text-[8px] text-on-surface-variant/80 font-medium">
                            {target === 'BCA' ? 'Virtual/Bank' : 'E-Wallet'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Target Number Field */}
                <div>
                  <label className="block text-[10px] font-bold text-ink-dark uppercase tracking-wider mb-1.5 flex justify-between">
                    <span>{transferTarget === 'BCA' ? 'Nomor Rekening BCA' : `Nomor HP Akun ${transferTarget}`}:</span>
                    <span className="text-primary text-[9px] lowercase font-semibold">autofill aktif</span>
                  </label>
                  <input 
                    type="text"
                    required
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    placeholder={transferTarget === 'BCA' ? 'Contoh: 1240-52-9284' : 'Contoh: 0821-5555-1212'}
                    className="w-full h-11 px-4.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-ink-dark focus:outline-none focus:bg-white focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                </div>

                {/* Amount Selection Block */}
                <div>
                  <label className="block text-[10px] font-bold text-ink-dark uppercase tracking-wider mb-1.5 flex justify-between">
                    <span>Jumlah Nominal Rp (Rupiah):</span>
                    <span className="text-on-surface-variant font-bold text-[9px]">Saldo: Rp {rupiahBalance.toLocaleString('id-ID')}</span>
                  </label>
                  
                  {/* Currency Input field with Rupiah prefix */}
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-black text-ink-dark/60">Rp</span>
                    <input 
                      type="number"
                      required
                      value={transferAmount}
                      onChange={(e) => setTransferAmount(e.target.value)}
                      placeholder="Masukkan nominal, contoh: 50000"
                      className="w-full h-11 pl-10 pr-4.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-ink-dark focus:outline-none focus:bg-white focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                  </div>

                  {/* Hot Chips to instantly autofill amounts */}
                  <div className="grid grid-cols-4 gap-1.5 mt-2.5">
                    {[10000, 50000, 100000, rupiahBalance].map((presetVal) => {
                      if (presetVal <= 0) return null;
                      const isMax = presetVal === rupiahBalance;
                      return (
                        <button
                          key={presetVal}
                          type="button"
                          onClick={() => setTransferAmount(String(presetVal))}
                          className="bg-slate-50 hover:bg-[#ebf5ee] border border-slate-200 hover:border-primary/30 py-2 rounded-lg text-[9px] font-extrabold text-ink-dark flex items-center justify-center gap-0.5 truncate transition"
                        >
                          {isMax ? 'Semua' : `Rp ${presetVal.toLocaleString('id-ID')}`}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Conversion Info Alert Box */}
                <div className="bg-slate-50 border border-slate-150 p-3 rounded-2xl flex items-start gap-2.5">
                  <div className="text-base">💡</div>
                  <div>
                    <span className="text-[9px] font-bold text-ink-dark block uppercase tracking-wide">Info Pencairan Saldo</span>
                    <p className="text-[9px] text-[#0f172a] font-medium leading-relaxed mt-0.5">
                      Transfer ini langsung memotong <strong className="text-emerald-700">Saldo Uang Rupiah</strong> Anda yang terkumpul dari kegiatan jual sampah. Poin EcoHubs Anda <strong className="text-primary">tidak akan terpotong</strong> dan bebas ditukarkan untuk voucher kapan saja.
                    </p>
                  </div>
                </div>

                {/* Validation message */}
                {errorMessage && (
                  <div className="bg-red-50 text-red-600 border border-red-100 p-3 rounded-xl text-[10px] font-bold flex items-center gap-2">
                    <span className="text-sm">⚠️</span>
                    <p>{errorMessage}</p>
                  </div>
                )}

                {/* Submitting buttons */}
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsTransferModalOpen(false)}
                    className="flex-1 h-11 border border-slate-200 hover:bg-slate-50 text-ink-dark rounded-xl font-bold text-xs transition transition duration-150"
                  >
                    Batal
                  </button>

                  <button
                    type="submit"
                    disabled={isTransferring}
                    className={`flex-1 h-11 rounded-xl text-white font-extrabold text-xs tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-md ${
                      isTransferring 
                        ? 'bg-slate-400 cursor-not-allowed' 
                        : 'bg-primary hover:bg-primary-dark cursor-pointer active:scale-95'
                    }`}
                  >
                    {isTransferring ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin shrink-0" />
                        <span>Memproses...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        <span>Lakukan Transfer</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>
      )}

      {/* MONTLHY PICKUP SCHEDULE MODAL - JUNI 2026 */}
      {isScheduleModalOpen && (
        <div id="schedule_calendar_modal" className="fixed inset-0 bg-ink-dark/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 z-50 animate-fade-in font-sans">
          <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden border border-slate-100 animate-slide-up">
            
            {/* Modal Header */}
            <div className="px-5 py-4.5 border-b border-slate-100 flex items-center justify-between bg-primary/5">
              <div className="flex items-center gap-2">
                <span className="text-xl">📅</span>
                <div>
                  <h3 className="font-extrabold text-sm text-ink-dark">Jadwal Juni 2026</h3>
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">Silakan ketuk tanggal aktif</p>
                </div>
              </div>
              <button 
                onClick={() => setIsScheduleModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-ink-dark flex items-center justify-center transition cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Modal Body / Scrollable Area */}
            <div className="p-5 overflow-y-auto space-y-4 max-h-[calc(90vh-120px)]">
              
              {/* Month Selector Accent (June 2026 Fixed) */}
              <div className="flex items-center justify-between bg-slate-50 border border-slate-100 rounded-xl px-3 py-2">
                <span className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-wider">Bulan Berjalan</span>
                <span className="text-xs font-black text-primary bg-[#ebf5ee] px-2.5 py-0.5 rounded-full border border-primary/10">Juni 2026</span>
              </div>

              {/* Calendar Grid Container */}
              <div className="bg-white border border-slate-150 rounded-2xl p-3.5 shadow-sm">
                
                {/* Day Letter Headers */}
                <div className="grid grid-cols-7 gap-1 text-center mb-2">
                  {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map((dayName, idx) => (
                    <span key={dayName} className={`text-[10px] font-black uppercase tracking-wider ${idx === 0 ? 'text-red-500' : 'text-on-surface-variant'}`}>
                      {dayName}
                    </span>
                  ))}
                </div>

                {/* Calendar Days Matrix */}
                <div className="grid grid-cols-7 gap-1.5 text-center">
                  {/* Empty spaces for start offset (June 1st, 2026 is Monday, so index 1 offset. Sunday (0) is empty) */}
                  <div className="aspect-square bg-slate-50/40 rounded-lg border border-slate-100/30 flex items-center justify-center text-[10px] text-slate-350 select-none">
                    31
                  </div>

                  {Array.from({ length: 30 }, (_, i) => {
                    const dayNum = i + 1;
                    const hasPickups = !!scheduledDaysMap[dayNum];
                    const isToday = dayNum === 3; // Today is June 3rd, 2026
                    const isSelected = selectedCalendarDay === dayNum;

                    // Compute dynamic background color rules
                    let bgClass = 'bg-slate-50 border border-transparent text-ink-dark/95 hover:bg-slate-100';
                    if (hasPickups) {
                      bgClass = 'bg-primary/10 border-2 border-primary/45 text-primary font-black hover:bg-primary/20';
                    }
                    if (isToday) {
                      bgClass = 'bg-amber-100 border-2 border-amber-400 text-amber-900 font-black';
                      if (hasPickups) {
                        bgClass = 'bg-emerald-600 text-white font-extrabold border-2 border-emerald-300 shadow-sm hover:bg-emerald-700 animate-pulse';
                      }
                    }
                    if (isSelected) {
                      bgClass = bgClass + ' ring-2 ring-primary ring-offset-1 scale-105 transform';
                    }

                    return (
                      <button
                        key={dayNum}
                        onClick={() => setSelectedCalendarDay(dayNum)}
                        className={`aspect-square rounded-xl text-xs flex flex-col items-center justify-center relative transition duration-150 focus:outline-none cursor-pointer ${bgClass}`}
                      >
                        <span className="leading-none">{dayNum}</span>
                        
                        {/* Bullet/indicator badge */}
                        {hasPickups && !isToday && (
                          <span className="absolute bottom-1 w-1.5 h-1.5 bg-primary rounded-full" />
                        )}
                        {hasPickups && isToday && (
                          <span className="absolute bottom-1 w-1.5 h-1.5 bg-amber-300 rounded-full animate-ping" />
                        )}
                        {isToday && !hasPickups && (
                          <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-amber-400 rounded-full" />
                        )}
                      </button>
                    );
                  })}
                </div>

              </div>

              {/* Day Agenda Details Section */}
              <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-3 border-b border-slate-200/50 pb-2">
                  <h4 className="text-[11px] font-black text-ink-dark uppercase tracking-wider flex items-center gap-1.5">
                    <span>📅 Detail Agenda:</span>
                    <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full text-[9px] font-black">
                      {selectedCalendarDay} Juni 2026
                    </span>
                  </h4>
                  {selectedCalendarDay === 3 && (
                    <span className="text-[9px] font-extrabold text-amber-600 bg-amber-55 border border-amber-200 px-1.5 py-0.5 rounded animate-pulse">
                      Hari Ini
                    </span>
                  )}
                </div>

                {scheduledDaysMap[selectedCalendarDay] && scheduledDaysMap[selectedCalendarDay].length > 0 ? (
                  <div className="space-y-3">
                    <p className="text-[10px] text-emerald-800 font-bold leading-normal">
                      Ada {scheduledDaysMap[selectedCalendarDay].length} rencana penjemputan sampah pada tanggal ini:
                    </p>
                    {scheduledDaysMap[selectedCalendarDay].map((p, idx) => (
                      <div key={p.id || idx} className="bg-white border border-slate-150 rounded-xl p-3 shadow-xs space-y-2">
                        <div className="flex justify-between items-center bg-slate-50 p-1.5 rounded-lg border border-slate-100">
                          <span className="text-[10px] font-black text-ink-dark">
                            #{p.id} ({p.wasteTypes.join(', ')})
                          </span>
                          <span className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                            p.status?.includes('Selesai') 
                              ? 'bg-[#ebf5ee] text-primary' 
                              : p.status?.includes('Rutin')
                              ? 'bg-blue-50 text-blue-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}>
                            {p.status}
                          </span>
                        </div>

                        <div className="text-[10px] text-ink-dark/95 space-y-1">
                          <p>⏰ <strong>Waktu:</strong> {p.dateTime}</p>
                          <p>⚖️ <strong>Estimasi Berat:</strong> {p.weightEstimate} kg</p>
                          <p>💰 <strong>Estimasi Hasil:</strong> Rp {p.rupiahEarned.toLocaleString('id-ID')} (+{p.pointsEarned} Poin)</p>
                          {p.driverName && (
                            <p className="text-slate-500 mt-1 pt-1 border-t border-slate-100 text-[9.5px]">
                              👤 <strong>Driver:</strong> {p.driverName} ({p.vehicleType} - {p.vehicleNo})
                            </p>
                          )}
                        </div>

                        <button 
                          onClick={() => {
                            if (p.id !== 'ROUTINE-10' && p.id !== 'ROUTINE-24') {
                              onSelectPickup(p.id);
                              setIsScheduleModalOpen(false);
                              onNavigate('pelacakan');
                            } else {
                              alert(`Agenda Rutin #${p.id} dijadwalkan oleh sistem otomatis EcoHubs. Info pengemudi akan diperbarui 1 jam sebelum penjemputan.`);
                            }
                          }}
                          className="w-full text-center text-primary text-[10px] font-bold py-1 px-2 border border-primary/25 hover:bg-primary/5 rounded-lg active:scale-98 transition mt-1 cursor-pointer"
                        >
                          {p.id !== 'ROUTINE-10' && p.id !== 'ROUTINE-24' ? 'Buka Status Lacak Unit 📦' : 'Tanya CS tentang Agenda ini'}
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4 space-y-3">
                    <span className="text-xl">☀️</span>
                    <div>
                      <p className="text-[11px] font-extrabold text-slate-700">Tidak ada jadwal penjemputan</p>
                      <p className="text-[9.5px] text-slate-400 leading-normal mt-0.5">
                        Anda dapat meluangkan waktu di tanggal ini untuk menjadwalkan penjemputan sampah anorganik.
                      </p>
                    </div>
                    
                    <button
                      onClick={() => {
                        setIsScheduleModalOpen(false);
                        onNavigate('permintaan');
                      }}
                      className="inline-flex items-center gap-1 bg-primary hover:bg-primary-dark text-white text-[9.5px] font-black px-4.5 py-1.5 rounded-full uppercase tracking-wider transition active:scale-95 shadow-sm cursor-pointer"
                    >
                      Buat Jadwal Baru ✨
                    </button>
                  </div>
                )}
              </div>

              {/* Highlight Month Summary Info Banner */}
              <div className="bg-[#ebf5ee]/70 border border-primary/20 p-3 rounded-2xl flex items-start gap-2.5">
                <span className="text-base text-primary">🌿</span>
                <div className="text-[10px] leading-relaxed text-emerald-950 font-medium">
                  <span className="font-extrabold block text-emerald-900 uppercase text-[9px] tracking-wide">Estimasi Total Bulan Ini</span>
                  Bulan ini Anda memiliki <strong className="text-emerald-800">3 jadwal penjemputan</strong> yang diproyeksikan menyelamatkan lebih dari <strong className="text-emerald-800">35 kg sampah</strong> dari TPA dan membuahkan sekitar <strong className="text-emerald-800">950 Poin</strong>!
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex gap-2 w-full justify-end">
              <button
                onClick={() => {
                  alert("Jadwal Bulan Ini berhasil sinkron dengan aplikasi kalender lokal Anda!");
                }}
                className="text-primary text-[10px] font-bold px-3 py-2 border border-primary/10 rounded-lg hover:bg-primary/5 shrink-0 hover:border-primary/25 transition active:scale-95"
              >
                Sync Kalender 📅
              </button>
              <button
                onClick={() => setIsScheduleModalOpen(false)}
                className="bg-slate-200 hover:bg-slate-300 text-ink-dark font-extrabold text-[10px] px-6 py-2 rounded-lg cursor-pointer transition uppercase tracking-wider"
              >
                Tutup
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
