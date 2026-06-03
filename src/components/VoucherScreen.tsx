import React, { useState } from 'react';
import { Ticket, ArrowLeft, CheckCircle2, AlertCircle, ShoppingBag, Truck, Zap, Coffee, Search, Info } from 'lucide-react';
import { Screen, User, Voucher } from '../types';
import BottomNavigation from './BottomNavigation';

interface VoucherScreenProps {
  onNavigate: (target: Screen) => void;
  user: User;
  onUpdateUser: (userData: Partial<User>) => void;
  vouchers: Voucher[];
  onRedeemVoucher: (voucherId: string) => void;
}

export default function VoucherScreen({ 
  onNavigate, 
  user, 
  onUpdateUser, 
  vouchers,
  onRedeemVoucher
}: VoucherScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [successRedeem, setSuccessRedeem] = useState<Voucher | null>(null);
  const [activeTab, setActiveTab] = useState<'tukar' | 'riwayat'>('tukar');

  const categories = ['Semua', 'Belanja', 'Transportasi', 'Listrik / PLN', 'Sembako'];

  const filteredVouchers = selectedCategory === 'Semua' 
    ? vouchers 
    : vouchers.filter(v => v.category === selectedCategory);

  const handleRedeemClick = (voucher: Voucher) => {
    if (voucher.isRedeemed) {
      alert(`Kode voucher Anda: ${voucher.code || 'ECO-REDEEM-99'}. Silakan gunakan di aplikasi terkait!`);
      return;
    }

    if (user.points < voucher.pointCost) {
      alert(`Maaf, poin Anda tidak mencukupi untuk menukar voucher ini. Silakan buat penjemputan sampah baru untuk mengumpulkan poin.`);
      return;
    }

    // Deduct points
    onUpdateUser({ points: user.points - voucher.pointCost });
    onRedeemVoucher(voucher.id);
    
    const redeemedObj = {
      ...voucher,
      code: `ECO-${voucher.category === 'Belanja' ? 'ALFA' : 'PLN'}-${Math.floor(1000 + Math.random() * 9000)}`
    };
    setSuccessRedeem(redeemedObj);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Belanja': return <ShoppingBag className="h-4.5 w-4.5" />;
      case 'Transportasi': return <Truck className="h-4.5 w-4.5" />;
      case 'Listrik / PLN': return <Zap className="h-4.5 w-4.5" />;
      default: return <Coffee className="h-4.5 w-4.5" />;
    }
  };

  return (
    <div id="voucher_screen_container" className="min-h-screen bg-bg-eco flex flex-col font-sans pb-24 relative justify-between">
      
      {/* Header */}
      <div>
        <header id="voucher_header" className="sticky top-0 bg-white border-b border-slate-100 px-5 py-4 flex items-center justify-between z-10">
          
          {/* Target for xpath: `//button[contains(., 'arrow_back')]` */}
          <button 
            id="back_btn_voucher"
            onClick={() => onNavigate('beranda')}
            className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 text-ink-dark hover:text-primary flex items-center justify-center transition cursor-pointer relative"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="absolute opacity-0 pointer-events-none select-none">arrow_back</span>
          </button>
          
          <h1 className="font-bold text-sm tracking-tight text-ink-dark">Tukar Voucher</h1>
          
          <div className="bg-primary/10 border border-primary/20 text-primary rounded-xl py-1 px-2.5 text-xs font-black">
            {user.points.toLocaleString('id-ID')} Poin
          </div>
        </header>

        {/* Tab Switcher */}
        <div id="voucher_tab_switcher" className="flex border-b border-slate-100 bg-white">
          <button 
            id="tab_tukar_voucher"
            onClick={() => setActiveTab('tukar')}
            className={`flex-1 text-center py-3 text-xs font-extrabold border-b-2 transition ${
              activeTab === 'tukar' 
                ? 'border-primary text-primary' 
                : 'border-transparent text-on-surface-variant hover:text-ink-dark'
            }`}
          >
            🎟️ Katalog Voucher
          </button>
          <button 
            id="tab_riwayat_voucher"
            onClick={() => setActiveTab('riwayat')}
            className={`flex-1 text-center py-3 text-xs font-extrabold border-b-2 transition flex items-center justify-center gap-1.5 ${
              activeTab === 'riwayat' 
                ? 'border-primary text-primary' 
                : 'border-transparent text-on-surface-variant hover:text-ink-dark'
            }`}
          >
            📋 Riwayat Penukaran 
            {vouchers.filter(v => v.isRedeemed).length > 0 && (
              <span className="bg-primary text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center">
                {vouchers.filter(v => v.isRedeemed).length}
              </span>
            )}
          </button>
        </div>

        {activeTab === 'tukar' ? (
          <>
            {/* Filter categories bar */}
            <section id="voucher_categories_bar" className="px-5 mt-4">
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`py-1.5 px-3 rounded-xl text-xs font-bold tracking-tight whitespace-nowrap transition cursor-pointer ${
                      selectedCategory === cat 
                        ? 'bg-primary text-white shadow-sm' 
                        : 'bg-white border border-slate-200 text-ink-dark/80 hover:bg-slate-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </section>

            {/* Voucher list */}
            <section id="voucher_list_grid" className="px-5 mt-5 space-y-3.5">
              {filteredVouchers.map((voucher) => (
                <div 
                  key={voucher.id}
                  className={`bg-white rounded-2xl p-4 border border-slate-150 shadow-sm flex gap-4 relative overflow-hidden transition hover:shadow-md ${
                    voucher.isRedeemed ? 'opacity-90 border-emerald-50 bg-[#ebf5ee]/10' : ''
                  }`}
                >
                  {/* Category tag */}
                  <span className="absolute top-2.5 right-2.5 text-[8px] font-bold tracking-widest text-on-surface-variant bg-slate-100 px-2 py-0.5 rounded uppercase font-display">
                    {voucher.category}
                  </span>

                  {/* Icon / Image Placeholder */}
                  <div className={`w-12 h-12 rounded-xl shrink-0 flex items-center justify-center ${voucher.imagePlaceholderColor} text-white shadow`}>
                    {getCategoryIcon(voucher.category)}
                  </div>

                  {/* Body */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-black text-xs text-ink-dark leading-tight">{voucher.title}</h3>
                      <p className="text-[10px] text-on-surface-variant font-bold mt-0.5">{voucher.provider}</p>
                    </div>

                    <div className="flex justify-between items-center mt-3 pt-2 border-t border-slate-50">
                      <div className="flex flex-col">
                        <span className="text-[9px] text-on-surface-variant uppercase tracking-wider font-bold">Dibutuhkan</span>
                        <span className="text-sm font-black text-primary leading-tight font-display">
                          {voucher.pointCost.toLocaleString('id-ID')} Poin
                        </span>
                      </div>

                      {/* Redeem Button */}
                      <button
                        onClick={() => handleRedeemClick(voucher)}
                        className={`py-1.5 px-3 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                          voucher.isRedeemed 
                            ? 'bg-emerald-50 text-primary border border-primary/20' 
                            : 'bg-primary hover:bg-primary-dark text-white shadow active:scale-95'
                        }`}
                      >
                        {voucher.isRedeemed ? 'Gunakan' : 'Tukar'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {filteredVouchers.length === 0 && (
                <div className="text-center py-12 space-y-2">
                  <AlertCircle className="h-10 w-10 text-on-surface-variant/40 mx-auto" />
                  <p className="text-xs font-bold text-on-surface-variant">Voucher kategori ini belum tersedia.</p>
                </div>
              )}
            </section>
          </>
        ) : (
          <section id="voucher_history_section" className="px-5 mt-4 space-y-3.5">
            {vouchers.filter(v => v.isRedeemed).length === 0 ? (
              <div className="text-center py-16 px-5 space-y-3.5 bg-white border border-slate-150 rounded-2xl mt-4">
                <span className="text-4xl block">🎟️</span>
                <div>
                  <p className="text-xs font-black text-slate-700">Belum Ada Voucher Ditukar</p>
                  <p className="text-[10px] text-slate-400 max-w-xs mx-auto mt-1 leading-normal font-medium">
                    Kumpulkan banyak Poin dengan mendaur ulang sampah Anda di armada EcoHubs, lalu tukarkan di sini!
                  </p>
                </div>
                <button
                  id="empty_history_catalog_btn"
                  onClick={() => setActiveTab('tukar')}
                  className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary-dark text-white text-[10px] font-black px-4 py-2 rounded-xl transition active:scale-95 shadow-sm cursor-pointer"
                >
                  Lihat Katalog Voucher ✨
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                <div className="bg-[#ebf5ee]/70 border border-primary/10 p-3 rounded-2xl flex gap-2.5 w-full">
                  <span className="text-sm">🌿</span>
                  <p className="text-[10px] text-emerald-950 font-bold leading-relaxed">
                    <strong>Pemberitahuan:</strong> Silakan salin Kode Voucher Anda dan masukkan ke halaman check out pada aplikasi mitra berkaitan untuk menikmati potongan atau promo menarik.
                  </p>
                </div>

                <div id="redeemed_vouchers_list" className="space-y-3.5">
                  {vouchers.filter(v => v.isRedeemed).map((voucher) => (
                    <div 
                      key={voucher.id}
                      className="bg-white rounded-2xl p-4 border border-slate-150 shadow-sm relative overflow-hidden flex flex-col justify-between"
                    >
                      {/* Decorative side accent */}
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
                      
                      <div className="flex gap-3 items-start pl-2">
                        <div className={`w-10 h-10 rounded-xl shrink-0 flex items-center justify-center ${voucher.imagePlaceholderColor} text-white shadow`}>
                          {getCategoryIcon(voucher.category)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="text-[8px] font-bold text-primary bg-[#ebf5ee] px-1.5 py-0.5 rounded uppercase tracking-wider">
                            {voucher.category}
                          </span>
                          <h3 className="font-extrabold text-xs text-ink-dark leading-tight mt-1">{voucher.title}</h3>
                          <p className="text-[9px] text-on-surface-variant font-semibold mt-0.5">{voucher.provider}</p>
                        </div>
                      </div>

                      {/* Voucher Code and Action */}
                      <div className="mt-3.5 pt-3 border-t border-dashed border-slate-200 pl-2 flex flex-col gap-3 justify-between items-stretch">
                        <div className="bg-slate-50 border border-slate-150 rounded-xl px-3 py-1.5 flex items-center justify-between gap-2 min-w-0 flex-1">
                          <div className="min-w-0">
                            <p className="text-[7.5px] text-on-surface-variant font-bold uppercase tracking-wider leading-none">KODE KLAIM</p>
                            <p className="text-xs font-black font-mono tracking-widest text-[#0051d5] select-all truncate mt-1">
                              {voucher.code || 'ECO-REDEEM-99'}
                            </p>
                          </div>
                          <button
                            id={`copy_redeemed_code_${voucher.id}`}
                            onClick={() => {
                              navigator.clipboard.writeText(voucher.code || 'ECO-REDEEM-99');
                              alert('Kode voucher berhasil disalin!');
                            }}
                            className="bg-[#ebf5ee] hover:bg-emerald-100 text-primary border border-primary/10 font-bold text-[9px] px-2.5 py-1 rounded-lg shrink-0 active:scale-95 transition cursor-pointer"
                          >
                            Salin
                          </button>
                        </div>

                        <button
                          id={`how_to_use_btn_${voucher.id}`}
                          onClick={() => {
                            alert(`Petunjuk Penggunaan:\n1. Salin kode: ${voucher.code || 'ECO-REDEEM-99'}\n2. Buka aplikasi ${voucher.provider}\n3. Masukkan kode ini saat pembayaran atau check out.`);
                          }}
                          className="w-full bg-slate-100 hover:bg-slate-200 text-ink-dark font-extrabold text-[10px] py-1.5 rounded-xl transition cursor-pointer flex items-center justify-center gap-1 shrink-0"
                        >
                          Cara Pakai 💡
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}
      </div>

      {/* Success Modal overlays - realistic redemption feel */}
      {successRedeem && (
        <div id="voucher_success_overlay" className="fixed inset-0 bg-ink-dark/60 backdrop-blur-sm flex items-center justify-center p-5 z-50">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full text-center space-y-4 shadow-2xl border border-slate-100">
            <div className="w-14 h-14 bg-[#ebf5ee] text-primary rounded-full flex items-center justify-center mx-auto shadow">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <div>
              <h3 className="text-md font-extrabold text-ink-dark font-display">Penukaran Berhasil!</h3>
              <p className="text-xs text-on-surface-variant/90 leading-relaxed font-semibold mt-1">
                Poin Anda telah dikurangi dengan sukses untuk menukar voucher {successRedeem.title}.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
              <span className="text-[9px] text-on-surface-variant/90 font-bold uppercase tracking-wider">KODE VOUCHER ANDA</span>
              <p className="text-lg font-black font-mono tracking-widest text-[#0051d5] mt-1 select-all">{successRedeem.code}</p>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(successRedeem.code || '');
                  alert('Kode voucher berhasil disalin!');
                }}
                className="text-[9px] text-primary font-bold hover:underline mt-2 flex items-center justify-center gap-1 mx-auto"
              >
                Salin Kode
              </button>
            </div>

            <div className="bg-sky-50 border border-sky-100 rounded-xl p-2.5 text-left flex gap-2">
              <Info className="h-4.5 w-4.5 text-blue-500 shrink-0 mt-0.5" />
              <p className="text-[8px] text-blue-900 leading-normal font-bold">
                Silakan masukkan kode voucher di atas di halaman check out penyedia layanan berkaitan untuk mendapatkan potongan harga.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  setSuccessRedeem(null);
                  setActiveTab('riwayat');
                }}
                className="w-full py-2.5 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-black transition shadow cursor-pointer uppercase tracking-wider"
              >
                Lihat Riwayat Saya 📋
              </button>
              <button
                onClick={() => setSuccessRedeem(null)}
                className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition cursor-pointer"
              >
                Kembali ke Toko
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FIXED BOTTOM NAVIGATION BAR WITH RELEVANT XPATHS */}
      <BottomNavigation currentScreen="voucher" onNavigate={onNavigate} />

    </div>
  );
}
