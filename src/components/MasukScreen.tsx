import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, HelpCircle, ArrowRight, Leaf } from 'lucide-react';
import { Screen, User } from '../types';
import UserAvatar from './UserAvatar';

interface MasukScreenProps {
  onNavigate: (target: Screen) => void;
  user: User;
  onUpdateUser: (userData: Partial<User>) => void;
}

export default function MasukScreen({ onNavigate, user, onUpdateUser }: MasukScreenProps) {
  const [email, setEmail] = useState(user.email || 'kenzen018@gmail.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Email bervalidasi diperlukan');
      return;
    }
    // Update active user state
    onUpdateUser({ email });
    onNavigate('beranda');
  };

  return (
    <div id="masuk_screen_container" className="min-h-screen bg-bg-eco flex flex-col items-center justify-between p-5 relative overflow-hidden font-sans">
      
      {/* Decorative Top Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      {/* Brand Header */}
      <div id="brand_header" className="flex flex-col items-center mt-8 z-10 w-full text-center">
        {/* Beautiful leaf badge matching the look at beranda page */}
        <div 
          id="brand_logo_box" 
          className="transform transition hover:scale-110 duration-300 w-20 h-20 rounded-2xl bg-white border border-slate-100 flex items-center justify-center p-2.5 shadow-md"
        >
          <div className="w-full h-full bg-primary/10 rounded-xl flex items-center justify-center shadow-inner">
            <Leaf className="h-9 w-9 text-primary stroke-[2.2]" />
          </div>
        </div>

        <h1 id="brand_title" className="text-3xl font-bold font-display tracking-tight text-primary mt-4">EcoHubs</h1>
        <p id="brand_slogan" className="text-sm font-medium text-on-surface-variant tracking-wider mt-1">Efisiensi dan Tanggung Jawab.</p>
      </div>

      {/* Main Login Card */}
      <div id="login_card" className="w-full max-w-md bg-white border border-surface-highest/60 rounded-3xl p-6 shadow-xl my-6 z-10 transition duration-300 hover:shadow-2xl">
        <h2 id="login_title" className="text-xl font-bold text-ink-dark">Selamat Datang Kembali</h2>
        <p id="login_subtitle" className="text-xs text-on-surface-variant font-medium mt-1 leading-relaxed">
          Masukkan kredensial Anda untuk mengelola kontribusi Anda.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <div id="login_error" className="bg-danger-red/10 border border-danger-red/20 text-danger-red text-xs py-2 px-3 rounded-md">
              {error}
            </div>
          )}

          {/* Email input */}
          <div id="email_input_group">
            <label className="block text-xs font-semibold text-ink-dark uppercase tracking-wider mb-2">
              Email atau Nomor Telepon
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 h-5 w-5 text-on-surface-variant/70" />
              <input
                id="email_input"
                type="text"
                placeholder="alex@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
              />
            </div>
          </div>

          {/* Password input */}
          <div id="password_input_group">
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-semibold text-ink-dark uppercase tracking-wider">
                Kata Sandi
              </label>
              <a href="#" onClick={(e) => { e.preventDefault(); alert("Silakan hubungi administrator untuk mereset kata sandi."); }} className="text-xs font-semibold text-primary hover:underline">
                Lupa Kata Sandi?
              </a>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 h-5 w-5 text-on-surface-variant/70" />
              <input
                id="password_input"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
              />
              <button
                type="button"
                id="toggle_password_btn"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 text-on-surface-variant/70 hover:text-ink-dark transition"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            id="login_submit_btn"
            className="w-full py-3.5 bg-primary hover:bg-primary-dark text-white rounded-xl font-semibold text-sm transition shadow-md hover:shadow-lg flex items-center justify-center gap-2 mt-6 active:scale-[0.98]"
          >
            <span>Masuk</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Divider */}
        <div id="social_divider" className="flex items-center my-5">
          <div className="flex-1 border-t border-slate-200" />
          <span className="text-[11px] font-medium text-on-surface-variant/60 uppercase px-3 tracking-widest whitespace-nowrap">
            Atau lanjutkan dengan
          </span>
          <div className="flex-1 border-t border-slate-200" />
        </div>

        {/* Social logins */}
        <div id="social_logins_group" className="grid grid-cols-2 gap-3">
          <button
            onClick={() => {
              onUpdateUser({ name: 'Google User', email: 'google@ecohubs.id' });
              onNavigate('beranda');
            }}
            id="google_login_btn"
            className="flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 transition font-medium text-xs text-ink-dark active:scale-[0.98]"
          >
            <svg className="h-4 w-4" opacity="0.9" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22c-.23-.67-.35-1.37-.35-2.09z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.53 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
            </svg>
            <span>Google</span>
          </button>
          <button
            onClick={() => {
              onUpdateUser({ name: 'Apple User', email: 'apple@ecohubs.id' });
              onNavigate('beranda');
            }}
            id="apple_login_btn"
            className="flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 transition font-medium text-xs text-ink-dark active:scale-[0.98]"
          >
            <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.92.99-3.03-1 .04-2.22.67-2.94 1.5-.62.71-1.16 1.85-1.01 2.94.1.08.35.12.48.12.92 0 2.06-.59 2.48-1.53" />
            </svg>
            <span className="font-semibold">Apple</span>
          </button>
        </div>
      </div>

      {/* Footer / Account registration */}
      <div id="login_footer" className="flex flex-col items-center gap-3 mt-auto mb-4 z-10">
        <p className="text-sm font-medium text-on-surface-variant">
          Belum punya akun?{' '}
          <a
            href="#"
            id="register_link"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('daftar');
            }}
            className="text-primary hover:underline font-bold transition duration-200 text-emerald-700"
          >
            Daftar sekarang
          </a>
        </p>

        <div className="flex gap-4 text-[11px] text-on-surface-variant/60 font-semibold tracking-wider mt-2">
          <a href="#" className="hover:text-primary transition">Kebijakan Privasi</a>
          <span>•</span>
          <a href="#" className="hover:text-primary transition">Syarat dan Ketentuan</a>
        </div>
      </div>

      {/* Help Circle Floating Action button */}
      <button
        id="help_fab_button"
        onClick={() => alert("EcoHubs adalah platform daur ulang pintar. Pilih sampah plastik, kaca, logam, kertas, atau sampah elektronik, lalu buat tiket penjemputan untuk menghasilkan poin yang dapat ditukar dengan voucher belanja atau pulsa.")}
        className="fixed bottom-4 right-4 w-12 h-12 bg-white border border-slate-200 text-primary hover:text-primary-dark rounded-full flex items-center justify-center hover:shadow-xl shadow-md transition-all active:scale-95 duration-200 cursor-pointer"
        aria-label="Informasi bantuan"
      >
        <HelpCircle className="h-6 w-6" />
      </button>

    </div>
  );
}
