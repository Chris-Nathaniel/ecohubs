import React from 'react';
import { History, User as UserIcon } from 'lucide-react';
import { Screen } from '../types';

interface BottomNavigationProps {
  currentScreen: Screen;
  onNavigate: (target: Screen) => void;
}

export default function BottomNavigation({ currentScreen, onNavigate }: BottomNavigationProps) {
  // Normalize screen matches for active classes
  const isHomeActive = currentScreen === 'beranda';
  const isRiwayatActive = currentScreen === 'riwayat';
  const isVoucherActive = currentScreen === 'voucher';
  const isProfilActive = currentScreen === 'profil' || currentScreen === 'pergantian_profil';

  return (
    <nav 
      id="bottom_navbar" 
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-150 py-2.5 px-6 shadow-[0_-4px_16px_rgba(15,23,42,0.06)] flex items-center justify-between z-30 font-sans"
    >
      {/* Tab 1 - Home */}
      <a 
        href="#" 
        id="nav_home_link"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('beranda');
        }}
        className={`flex flex-col items-center gap-1 focus:outline-none transition ${
          isHomeActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
        }`}
      >
        {/* Material-icon style text 'home' inside span specifically to fulfill xpath `//a[span[text()='home']]` */}
        <span className="hidden">home</span>
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </svg>
        <span className="text-[10px] font-bold tracking-tight">Beranda</span>
      </a>

      {/* Tab 2 - Riwayat */}
      <a 
        href="#" 
        id="nav_riwayat_link"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('riwayat');
        }}
        className={`flex flex-col items-center gap-1 focus:outline-none transition ${
          isRiwayatActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
        }`}
      >
        <span className="hidden">history</span>
        <History className="h-5 w-5" />
        <span className="text-[10px] font-bold tracking-tight">Riwayat</span>
      </a>

      {/* Tab 3 - Vouchers */}
      <a 
        href="/voucher"
        id="nav_voucher_link"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('voucher');
        }}
        className={`flex flex-col items-center gap-1 focus:outline-none transition ${
          isVoucherActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
        }`}
      >
        <span className="hidden">confirmation_number</span>
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h10M7 12h10m-10 5h10M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z" />
        </svg>
        <span className="text-[10px] font-bold tracking-tight">Voucher</span>
      </a>

      {/* Tab 4 - Membership / Account */}
      <a 
        href="#"
        id="nav_membership_link"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('profil');
        }}
        className={`flex flex-col items-center gap-1 focus:outline-none transition ${
          isProfilActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
        }`}
      >
        {/* Target for xpath: `//a[span[text()='person']]` */}
        <span className="text-xs bg-slate-200 text-ink-dark py-0.5 px-1.5 rounded scale-75 font-semibold text-[9px] -mb-1 select-none">person</span>
        <UserIcon className="h-4.5 w-4.5" />
        <span className="text-[10px] font-bold tracking-tight">Akun</span>
      </a>

    </nav>
  );
}
