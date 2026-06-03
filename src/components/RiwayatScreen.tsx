import React from 'react';
import { 
  ArrowLeft, 
  History, 
  Sparkles, 
  Scale, 
  ChevronRight, 
  Check, 
  TrendingUp, 
  DollarSign, 
  Leaf, 
  Package, 
  BarChart3,
  Home,
  Ticket,
  User as UserIcon,
  Trash2
} from 'lucide-react';
import { Screen, Pickup, User } from '../types';
import BottomNavigation from './BottomNavigation';

interface RiwayatScreenProps {
  onNavigate: (target: Screen) => void;
  pickups: Pickup[];
  user: User;
}

export default function RiwayatScreen({ onNavigate, pickups, user }: RiwayatScreenProps) {
  // All completed sales pickups
  const completedPickups = pickups.filter(p => p.status === 'Selesai');

  // Let's define the waste categories to calculate statistics for
  const CATEGORY_MAP = [
    { id: 'plastik', name: 'Plastik', icon: '♻️', color: 'bg-emerald-50 text-emerald-600 border-emerald-100', keywords: ['plastik', 'plastic'] },
    { id: 'kertas', name: 'Kertas/Kardus', icon: '📄', color: 'bg-amber-50 text-amber-600 border-amber-100', keywords: ['kertas', 'kardus', 'paper', 'cardboard'] },
    { id: 'kaca', name: 'Kaca', icon: '🍾', color: 'bg-sky-50 text-sky-600 border-sky-100', keywords: ['kaca', 'glass'] },
    { id: 'logam', name: 'Logam', icon: '⚙️', color: 'bg-indigo-50 text-indigo-600 border-indigo-100', keywords: ['logam', 'kaleng', 'besi', 'alumni', 'metal'] },
    { id: 'elektronik', name: 'Sampah Elektronik', icon: '💻', color: 'bg-purple-50 text-purple-600 border-purple-100', keywords: ['elektronik', 'kabel', 'baterai', 'electronic'] },
    { id: 'lainnya', name: 'Lainnya', icon: '📦', color: 'bg-slate-50 text-slate-600 border-slate-100', keywords: ['lainnya', 'umum', 'residu', 'other'] }
  ];

  // Dynamically calculate weight per category
  // If a pickup was completed, we divide its total weight among all selected waste types
  const categoryWeights: Record<string, number> = {
    plastik: 0,
    kertas: 0,
    kaca: 0,
    logam: 0,
    elektronik: 0,
    lainnya: 0
  };

  completedPickups.forEach(pickup => {
    const weight = pickup.weightEstimate || 0;
    const typesCount = pickup.wasteTypes.length || 1;
    const share = weight / typesCount;

    pickup.wasteTypes.forEach(type => {
      const typeLower = type.toLowerCase();
      // Find matching category
      const matchedCat = CATEGORY_MAP.find(cat => 
        cat.keywords.some(keyword => typeLower.includes(keyword))
      );

      if (matchedCat) {
        categoryWeights[matchedCat.id] += share;
      } else {
        categoryWeights['lainnya'] += share;
      }
    });
  });

  // Total accumulated weight
  const totalKg = Object.values(categoryWeights).reduce((sum, w) => sum + w, 0);

  // Let's compute overall stats
  const totalTransactions = completedPickups.length;
  const totalPointsRewarded = completedPickups.reduce((sum, p) => sum + p.pointsEarned, 0);
  const totalRupiahRewarded = completedPickups.reduce((sum, p) => sum + p.rupiahEarned, 0);

  return (
    <div id="riwayat_screen_container" className="min-h-screen bg-bg-eco flex flex-col justify-between pb-24 relative overflow-hidden font-sans">
      
      {/* Upper Area */}
      <div>
        {/* Header */}
        <header id="riwayat_header" className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-slate-100 px-5 py-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2.5">
            <button 
              onClick={() => onNavigate('beranda')}
              className="w-9 h-9 rounded-xl bg-slate-50 border border-slate-100 text-ink-dark hover:text-primary flex items-center justify-center transition cursor-pointer"
            >
              <ArrowLeft className="h-4.5 w-4.5" />
            </button>
            <h1 className="font-extrabold text-sm tracking-tight text-ink-dark">Riwayat Tabungan</h1>
          </div>
          
          <div className="bg-emerald-50 border border-emerald-100 text-primary text-[10px] font-extrabold py-1 px-3 rounded-full flex items-center gap-1">
            <History className="h-3 w-3" />
            {totalTransactions} Penjualan
          </div>
        </header>

        {/* Global Summary Hub Card */}
        <div id="riwayat_hero_stats" className="px-5 mt-4">
          <div className="bg-gradient-to-br from-emerald-800 via-[#108548] to-[#045228] text-white rounded-3xl p-5 shadow-lg relative overflow-hidden">
            <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-15 bg-cover bg-center pointer-events-none" style={{ backgroundImage: "radial-gradient(ellipse at center, white, transparent)" }} />
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-xl" />
            
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#91f8ae] uppercase flex items-center gap-1.5">
                  <Scale className="h-3.5 w-3.5" />
                  Total Sampah Terkumpul
                </span>
                <p className="text-3xl font-black font-display tracking-tight mt-1">
                  {totalKg.toLocaleString('id-ID', { maximumFractionDigits: 1 })} <span className="text-[#91f8ae] text-sm font-semibold font-sans">Kg</span>
                </p>
                <p className="text-[10px] text-emerald-100/80 font-medium mt-1 leading-normal">
                  Dari total {totalTransactions} kali transaksi penjemputan sampah mitra EcoHubs.
                </p>
              </div>

              <div className="w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                <BarChart3 className="h-5 w-5 text-[#91f8ae]" />
              </div>
            </div>

            {/* Sub stats row */}
            <div className="mt-4 pt-3.5 border-t border-white/15 grid grid-cols-2 gap-2">
              <div>
                <span className="text-[8px] text-emerald-200 uppercase font-black tracking-wider block">Koin Diperoleh</span>
                <span className="text-xs font-bold font-sans text-white">+{totalPointsRewarded.toLocaleString('id-ID')} pts</span>
              </div>
              <div className="border-l border-white/10 pl-3">
                <span className="text-[8px] text-emerald-200 uppercase font-black tracking-wider block">Uang Diperoleh</span>
                <span className="text-xs font-bold font-sans text-white">Rp {totalRupiahRewarded.toLocaleString('id-ID')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION: CATEGORY DYNAMIC BREAKDOWN (REPLACES HOME ACCUMULATION STATS) */}
        <section id="category_breakdown_section" className="px-5 mt-5">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant flex items-center gap-1">
              📊 Total Setiap Kategori Sampah
            </h2>
            <span className="text-[9px] text-primary font-bold">100% Terverifikasi</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {CATEGORY_MAP.map((cat) => {
              const weight = categoryWeights[cat.id];
              return (
                <div 
                  key={cat.id}
                  className="bg-white border border-slate-150 p-3 rounded-2xl flex flex-col justify-between shadow-sm hover:shadow-md transition duration-200"
                >
                  <div className="flex items-center gap-2 justify-between">
                    <span className="text-base shrink-0">{cat.icon}</span>
                    <span className="bg-slate-50 text-slate-500 font-bold text-[8px] tracking-wide uppercase px-1.5 py-0.5 rounded-full border border-slate-100">
                      {cat.id === 'elektronik' ? 'Lokal' : 'Mitra'}
                    </span>
                  </div>
                  <div className="mt-3.5">
                    <span className="text-[10px] text-on-surface-variant font-medium block truncate leading-none mb-1">{cat.name}</span>
                    <p className="text-base font-extrabold text-ink-dark flex items-baseline gap-1 leading-none">
                      {weight.toLocaleString('id-ID', { maximumFractionDigits: 1 })} <span className="text-slate-400 text-xs font-semibold">Kg</span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION: RAW SALES TRANSACTIONS LIST */}
        <section id="sales_transactions_history" className="px-5 mt-6">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant flex items-center gap-1">
              📝 Catatan Riwayat Penjualan Anda
            </h2>
            <span className="text-[9px] text-[#0f172a] font-semibold">Terbaru</span>
          </div>

          <div className="space-y-3">
            {completedPickups.length === 0 ? (
              <div className="bg-white border border-slate-150 rounded-2xl p-6 text-center">
                <span className="text-2xl block mb-2">🗑️</span>
                <p className="text-xs font-bold text-ink-dark">Belum ada riwayat penjualan</p>
                <p className="text-[10px] text-on-surface-variant font-medium mt-1">
                  Sampah yang ditarik via janjian penjemputan akan tercatat otomatis di halaman ini setelah status penjemputan selesai.
                </p>
              </div>
            ) : (
              completedPickups.map((pickup) => (
                <div 
                  key={pickup.id}
                  className="bg-white border border-slate-150 hover:border-slate-250 rounded-2xl p-4 shadow-sm relative overflow-hidden transition"
                >
                  {/* Small check circle */}
                  <div className="absolute right-3.5 top-3.5 bg-emerald-100 text-primary w-5 h-5 rounded-full flex items-center justify-center">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </div>

                  <div className="flex flex-col gap-1 pr-6">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-black text-primary bg-[#ebf5ee] px-2 py-0.5 rounded font-display uppercase">
                        Penjemputan #{pickup.id}
                      </span>
                      <span className="text-[10px] text-slate-400 font-semibold">• {pickup.dateTime}</span>
                    </div>

                    <p className="text-xs font-black text-ink-dark mt-1 flex items-baseline gap-1.5">
                      {pickup.weightEstimate} Kg <span className="text-slate-400 text-[10px] font-semibold">({pickup.wasteTypes.join(', ')})</span>
                    </p>

                    <div className="bg-slate-50 border border-slate-100 p-2 rounded-xl grid grid-cols-2 gap-2 mt-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px]">💎</span>
                        <div>
                          <span className="text-[8px] text-slate-400 font-bold block uppercase leading-[1]">Poin Masuk</span>
                          <span className="text-[10px] font-black text-primary">+{pickup.pointsEarned.toLocaleString('id-ID')} pts</span>
                        </div>
                      </div>
                      <div className="border-l border-slate-150 pl-2.5 flex items-center gap-1.5">
                        <span className="text-[11px]">💵</span>
                        <div>
                          <span className="text-[8px] text-slate-400 font-bold block uppercase leading-[1]">Uang Tunai</span>
                          <span className="text-[10px] font-black text-emerald-650">Rp {pickup.rupiahEarned.toLocaleString('id-ID')}</span>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-[9.5px] text-on-surface-variant font-medium mt-1.5 leading-tight flex items-center gap-1">
                      <span>👤 Driver: <strong className="text-ink-dark">{pickup.driverName}</strong></span>
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Education alert */}
        <div className="px-5 mt-5 pb-4">
          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex gap-3.5 items-start">
            <span className="text-lg">💡</span>
            <div>
              <h4 className="text-xs font-bold text-amber-900 leading-none">Mengapa berat sampah didistribusikan?</h4>
              <p className="text-[9.5px] text-amber-900/80 leading-relaxed font-semibold mt-1">
                Jika Anda menyerahkan lebih dari satu kategori bahan daur ulang dalam satu penjemputan, berat timbangan kotor akan didistribusikan rata ke setiap jenis kategori yang Anda laporkan demi mempermudah kalkulasi data dampak lingkungan Anda secara transparan.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FIXED BOTTOM NAVIGATION BAR */}
      <BottomNavigation currentScreen="riwayat" onNavigate={onNavigate} />

    </div>
  );
}
