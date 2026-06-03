import React, { useState } from 'react';
import { User, Lock, Mail, Phone, Eye, EyeOff, ClipboardCheck } from 'lucide-react';
import { Screen, User as UserType } from '../types';

interface DaftarScreenProps {
  onNavigate: (target: Screen) => void;
  user: UserType;
  onUpdateUser: (userData: Partial<UserType>) => void;
}

export default function DaftarScreen({ onNavigate, user, onUpdateUser }: DaftarScreenProps) {
  const [nama, setNama] = useState(user.name || 'Alex Johnson');
  const [email, setEmail] = useState(user.email || 'kenzen018@gmail.com');
  const [phone, setPhone] = useState(user.phone || '+62 821 1234 5678');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [agreePromise, setAgreePromise] = useState(true);
  const [error, setError] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama || !email || !phone) {
      setError('Harap isi semua kolom wajib.');
      return;
    }
    if (!agreeTerms || !agreePromise) {
      setError('Anda harus menyetujui syarat-syarat dan janji keberlanjutan.');
      return;
    }
    // Update user state
    onUpdateUser({ name: nama, email, phone });
    onNavigate('beranda');
  };

  return (
    <div id="daftar_screen_container" className="min-h-screen bg-bg-eco flex flex-col items-center justify-between p-5 relative overflow-hidden font-sans">
      
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div id="brand_header_register" className="flex flex-col items-center mt-6 z-10">
        <div id="brand_logo_register" className="flex items-center gap-2 text-primary font-display font-black text-2xl">
          <svg className="w-8 h-8 text-primary" fill="outline" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
          </svg>
          <span>EcoHubs</span>
        </div>
        <h1 id="register_title" className="text-2xl font-bold font-display tracking-tight text-ink-dark mt-2">Buat Akun</h1>
        <p id="register_subtitle" className="text-xs text-on-surface-variant font-medium mt-1 leading-relaxed">
          Mulai perjalanan Anda menuju bebas sampah hari ini.
        </p>
      </div>

      {/* Card Form */}
      <div id="register_card" className="w-full max-w-md bg-white border border-surface-highest/60 rounded-3xl p-6 shadow-xl my-4 z-10">
        
        {error && (
          <div id="register_error" className="bg-danger-red/10 border border-danger-red/20 text-danger-red text-xs py-2 px-3 rounded-xl mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          
          {/* Full Name */}
          <div id="fullname_group">
            <label className="block text-xs font-semibold text-ink-dark uppercase tracking-wider mb-1.5">
              Nama Lengkap
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-5 w-5 text-on-surface-variant/70" />
              <input
                id="reg_name_input"
                type="text"
                placeholder="Alex Johnson"
                value={nama}
                onChange={(e) => {
                  setNama(e.target.value);
                  setError('');
                }}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
              />
            </div>
          </div>

          {/* Email */}
          <div id="email_group">
            <label className="block text-xs font-semibold text-ink-dark uppercase tracking-wider mb-1.5">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-on-surface-variant/70" />
              <input
                id="reg_email_input"
                type="email"
                placeholder="alex@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
              />
            </div>
          </div>

          {/* Telephone */}
          <div id="phone_group">
            <label className="block text-xs font-semibold text-ink-dark uppercase tracking-wider mb-1.5">
              Nomor Telepon
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 h-5 w-5 text-on-surface-variant/70" />
              <input
                id="reg_phone_input"
                type="tel"
                placeholder="+1 (555) 000-0000"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setError('');
                }}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
              />
            </div>
          </div>

          {/* Password */}
          <div id="password_group">
            <label className="block text-xs font-semibold text-ink-dark uppercase tracking-wider mb-1.5">
              Kata Sandi
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-on-surface-variant/70" />
              <input
                id="reg_password_input"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
              />
              <button
                type="button"
                id="reg_toggle_pwd"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-on-surface-variant/70 hover:text-ink-dark"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Checks */}
          <div id="terms_checkboxes" className="space-y-2.5 pt-2">
            
            {/* Check 1 */}
            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                id="check_terms"
                checked={agreeTerms}
                onChange={(e) => {
                  setAgreeTerms(e.target.checked);
                  setError('');
                }}
                className="mt-0.5 h-4 w-4 text-primary bg-slate-50 border-slate-200 rounded focus:ring-primary focus:ring-2"
              />
              <span className="text-[11px] leading-tight text-on-surface-variant/80 font-medium">
                Saya setuju dengan <span className="text-primary font-bold">Syarat dan Ketentuan</span> serta <span className="text-primary font-bold">Kebijakan Privasi</span>.
              </span>
            </label>

            {/* Check 2 */}
            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                id="check_promise"
                checked={agreePromise}
                onChange={(e) => {
                  setAgreePromise(e.target.checked);
                  setError('');
                }}
                className="mt-0.5 h-4 w-4 text-primary bg-slate-50 border-slate-200 rounded focus:ring-primary focus:ring-2"
              />
              <span className="text-[11px] leading-tight text-on-surface-variant/80 font-medium">
                Saya menerima <span className="text-primary font-bold">Janji Keberlanjutan</span> untuk pengelolaan sampah ramah lingkungan.
              </span>
            </label>

          </div>

          {/* Lanjut ke Dashboard Button */}
          <button
            type="submit"
            id="register_submit_btn"
            className="w-full py-3 bg-primary hover:bg-primary-dark text-white rounded-xl font-semibold text-sm transition shadow-md hover:shadow-lg flex items-center justify-center gap-1.5 mt-5 active:scale-[0.98]"
          >
            Lanjut ke Dashboard
          </button>
        </form>

        {/* Divider */}
        <div id="reg_social_divider" className="flex items-center my-4">
          <div className="flex-1 border-t border-slate-150" />
          <span className="text-[10px] font-bold text-on-surface-variant/50 uppercase px-3 tracking-widest whitespace-nowrap">
            Atau daftar dengan
          </span>
          <div className="flex-1 border-t border-slate-150" />
        </div>

        {/* Alternatives */}
        <div id="reg_alternatives" className="grid grid-cols-2 gap-3">
          <button
            onClick={() => {
              onUpdateUser({ name: 'Google Client', email: 'registered.google@ecohubs.id' });
              onNavigate('beranda');
            }}
            className="flex items-center justify-center gap-2 py-2.5 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 transition font-medium text-xs text-ink-dark active:scale-[0.98]"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            </svg>
            <span>Google</span>
          </button>
          <button
            onClick={() => {
              onUpdateUser({ name: 'Facebook Client', email: 'facebook@ecohubs.id' });
              onNavigate('beranda');
            }}
            className="flex items-center justify-center gap-2 py-2.5 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 transition font-medium text-xs text-ink-dark active:scale-[0.98]"
          >
            <svg className="h-4 w-4 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.52-.93 8-4.96 8-9.75z" />
            </svg>
            <span className="font-semibold">Facebook</span>
          </button>
        </div>

      </div>

      {/* Footer link to Login with correct xpath 'Masuk di sini' */}
      <div id="register_footer" className="mt-auto mb-2 text-center text-sm font-medium text-on-surface-variant z-10">
        Sudah punya akun?{' '}
        <a
          href="#"
          id="login_link"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('masuk');
          }}
          className="text-primary hover:underline font-bold transition duration-200 text-emerald-700"
        >
          Masuk di sini
        </a>
      </div>

    </div>
  );
}
