import React, { useState } from 'react';
import { 
  User as UserIcon, 
  Mail, 
  Phone, 
  MapPin, 
  Lock, 
  LogOut, 
  Users, 
  Save, 
  CheckCircle, 
  Home, 
  Ticket, 
  Eye, 
  EyeOff,
  Sparkles,
  ShieldAlert
} from 'lucide-react';
import { Screen, User as UserType } from '../types';
import UserAvatar from './UserAvatar';
import BottomNavigation from './BottomNavigation';

interface ProfilScreenProps {
  onNavigate: (target: Screen) => void;
  user: UserType;
  onUpdateUser: (userData: Partial<UserType>) => void;
}

export default function ProfilScreen({ onNavigate, user, onUpdateUser }: ProfilScreenProps) {
  // Local states for edit form
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [email, setEmail] = useState(user.email);
  const [address, setAddress] = useState(user.address || 'Jl. Jenderal Sudirman No. Kav 21, Jakarta Selatan, DKI Jakarta');
  
  // States for password updating
  const [currentPassword, setCurrentPassword] = useState('●●●●●●●●');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Status and feedback states
  const [profileSuccess, setProfileSuccess] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSuccess(false);
    setErrorMessage('');

    if (!name.trim()) {
      setErrorMessage('Nama lengkap tidak boleh kosong');
      return;
    }
    if (!phone.trim()) {
      setErrorMessage('Nomor handphone tidak boleh kosong');
      return;
    }

    onUpdateUser({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim()
    });

    setProfileSuccess(true);
    setTimeout(() => setProfileSuccess(false), 3000);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordSuccess(false);
    setErrorMessage('');

    if (!newPassword.trim()) {
      setErrorMessage('Password baru tidak boleh kosong');
      return;
    }

    if (newPassword.length < 6) {
      setErrorMessage('Password baru harus minimal 6 karakter');
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setErrorMessage('Konfirmasi password baru tidak cocok');
      return;
    }

    // Save the new password
    onUpdateUser({ password: newPassword });
    setPasswordSuccess(true);
    setNewPassword('');
    setConfirmNewPassword('');
    setTimeout(() => setPasswordSuccess(false), 3000);
  };

  const handleLogout = () => {
    const confirm = window.confirm('Apakah Anda yakin ingin keluar dari akun EcoHubs Anda?');
    if (confirm) {
      onNavigate('masuk');
    }
  };

  const handleSwitchAccount = () => {
    const demoAccount = {
      name: 'Budi Santoso',
      email: 'budi.santoso@io.com',
      phone: '+62 812-9999-8888',
      points: 1200,
      rupiah: 32000,
      packageType: 'Gratis' as const,
      address: 'Komp. Menteng Elok Blok B4 No. 12, Jakarta Pusat'
    };
    
    onUpdateUser(demoAccount);
    setName(demoAccount.name);
    setPhone(demoAccount.phone);
    setEmail(demoAccount.email);
    setAddress(demoAccount.address);
    alert('Sukses berpindah akun! Anda sekarang masuk sebagai: Budi Santoso');
  };

  return (
    <div id="profil_screen_container" className="min-h-screen bg-bg-eco flex flex-col justify-between pb-24 relative overflow-hidden font-sans">
      
      {/* Header */}
      <div>
        <header id="profil_header" className="sticky top-0 bg-white border-b border-slate-100 px-5 py-4 flex items-center justify-between z-10">
          <h1 className="font-extrabold text-sm tracking-tight text-ink-dark">Profil & Akun Saya</h1>
          
          <button 
            onClick={() => onNavigate('pergantian_profil')}
            title="Ganti Foto atau Profil"
            className="focus:outline-none transition active:scale-95 cursor-pointer"
          >
            <UserAvatar user={user} size="sm" />
          </button>
        </header>

        {/* Global info card */}
        <div className="px-5 mt-4">
          <div className="bg-[#108548] text-white rounded-2xl p-4.5 shadow-md relative overflow-hidden">
            <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/5 rounded-full blur-xl" />
            <div className="flex items-center gap-3.5">
              <button 
                onClick={() => onNavigate('pergantian_profil')}
                title="Ganti Foto Profil Anda" 
                className="relative group focus:outline-none active:scale-95 transition cursor-pointer"
              >
                <UserAvatar user={user} size="lg" className="border-2 border-white/50" />
                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center text-[8px] font-bold opacity-0 group-hover:opacity-100 transition duration-150 text-white">
                  GANTI
                </div>
              </button>
              <div>
                <h3 className="font-extrabold text-sm leading-tight">{user.name}</h3>
                <p className="text-[10px] text-emerald-100 font-semibold mt-0.5">{user.email}</p>
                <div className="flex gap-2 items-center mt-1.5">
                  <span className="bg-white/20 backdrop-blur text-[9px] font-bold px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                    <Sparkles className="h-2.5 w-2.5 text-[#91f8ae]" />
                    Paket {user.packageType}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Info alerts */}
        {profileSuccess && (
          <div className="mx-5 mt-3.5 bg-emerald-50 border border-emerald-100 text-primary p-3 rounded-xl text-[10px] font-bold flex items-center gap-2 animate-fade-in">
            <CheckCircle className="h-4 w-4 shrink-0 text-primary" />
            <p>Profil berhasil diperbarui dan disimpan secara aman!</p>
          </div>
        )}

        {passwordSuccess && (
          <div className="mx-5 mt-3.5 bg-emerald-50 border border-emerald-100 text-primary p-3 rounded-xl text-[10px] font-bold flex items-center gap-2 animate-fade-in">
            <CheckCircle className="h-4 w-4 shrink-0 text-primary" />
            <p>Password Anda telah berhasil diganti!</p>
          </div>
        )}

        {errorMessage && (
          <div className="mx-5 mt-3.5 bg-red-50 border border-red-100 text-red-600 p-3 rounded-xl text-[10px] font-bold flex items-center gap-2 animate-fade-in">
            <ShieldAlert className="h-4 w-4 shrink-0 text-red-500" />
            <p>{errorMessage}</p>
          </div>
        )}

        <div className="px-5 mt-4 space-y-4">
          
          {/* USER PROFILE DETAILS FORM CONTAINER */}
          <div className="bg-white border border-slate-150 rounded-2xl p-4 shadow-sm space-y-3.5">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2 mb-1.5">
              <span className="text-sm">📝</span>
              <h2 className="text-[11px] font-bold text-ink-dark uppercase tracking-wider">Sunting Data Pengguna</h2>
            </div>

            <form onSubmit={handleUpdateProfile} className="space-y-3">
              {/* Name Field */}
              <div>
                <label className="block text-[9px] font-black text-on-surface-variant uppercase tracking-wider mb-1">Nama Lengkap</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    <UserIcon className="h-3.5 w-3.5" />
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-10 pl-9.5 pr-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:bg-white focus:border-primary focus:ring-1 focus:ring-primary transition-all text-ink-dark"
                  />
                </div>
              </div>

              {/* Handphone Field */}
              <div>
                <label className="block text-[9px] font-black text-on-surface-variant uppercase tracking-wider mb-1">Nomor Handphone</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full h-10 pl-9.5 pr-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:bg-white focus:border-primary focus:ring-1 focus:ring-primary transition-all text-ink-dark"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-[9px] font-black text-on-surface-variant uppercase tracking-wider mb-1">Alamat Email</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-10 pl-9.5 pr-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:bg-white focus:border-primary focus:ring-1 focus:ring-primary transition-all text-ink-dark"
                  />
                </div>
              </div>

              {/* Address Field */}
              <div>
                <label className="block text-[9px] font-black text-on-surface-variant uppercase tracking-wider mb-1">Alamat Utama Penjemputan</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-3 text-slate-400">
                    <MapPin className="h-3.5 w-3.5" />
                  </span>
                  <textarea
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full pl-9.5 pr-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:bg-white focus:border-primary focus:ring-1 focus:ring-primary transition-all text-ink-dark resize-none"
                    placeholder="Masukkan alamat pickup Anda secara lengkap..."
                  />
                </div>
              </div>

              {/* Save changes button */}
              <button
                type="submit"
                className="w-full h-10 bg-primary hover:bg-primary-dark text-white rounded-xl text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 transition active:scale-98 shadow-sm cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                <span>Simpan Perubahan Data</span>
              </button>
            </form>
          </div>

          {/* PASSWORD UPDATE SECTION */}
          <div className="bg-white border border-slate-150 rounded-2xl p-4 shadow-sm space-y-3.5">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2 mb-1.5">
              <span className="text-sm">🔑</span>
              <h2 className="text-[11px] font-bold text-ink-dark uppercase tracking-wider">Ganti Kata Sandi / Password</h2>
            </div>

            <form onSubmit={handleChangePassword} className="space-y-3">
              {/* Current Password display */}
              <div>
                <span className="block text-[9px] font-black text-on-surface-variant uppercase tracking-wider mb-1">Password Saat Ini</span>
                <input
                  type="text"
                  disabled
                  value={currentPassword}
                  className="w-full h-10 px-3.5 bg-slate-100 border border-slate-200 rounded-xl text-xs text-slate-400 font-bold select-none cursor-not-allowed"
                />
              </div>

              {/* New Password Input */}
              <div>
                <span className="block text-[9px] font-black text-on-surface-variant uppercase tracking-wider mb-1">Password Baru</span>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    <Lock className="h-3.5 w-3.5" />
                  </span>
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    placeholder="Masukkan sandi baru"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full h-10 pl-9.5 pr-10 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:bg-white focus:border-primary focus:ring-1 focus:ring-primary transition-all text-ink-dark"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showNewPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password Input */}
              <div>
                <span className="block text-[9px] font-black text-on-surface-variant uppercase tracking-wider mb-1">Konfirmasi Password Baru</span>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    <Lock className="h-3.5 w-3.5" />
                  </span>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Ketik ulang sandi baru"
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    className="w-full h-10 pl-9.5 pr-10 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:bg-white focus:border-primary focus:ring-1 focus:ring-primary transition-all text-ink-dark"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showConfirmPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-10 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 transition active:scale-98 shadow-sm cursor-pointer"
              >
                Ganti Password Baru
              </button>
            </form>
          </div>

          {/* DANGER & MANAGEMENT ZONE */}
          <div className="bg-white border border-slate-150 rounded-2xl p-4 shadow-sm space-y-3">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2 mb-1">
              <span className="text-sm">⚙️</span>
              <h2 className="text-[11px] font-bold text-ink-dark uppercase tracking-wider">Aksi Kelola Akun</h2>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleSwitchAccount}
                className="py-3 px-2 border border-slate-250 hover:bg-slate-50 rounded-xl text-[10px] font-extrabold text-slate-800 flex items-center justify-center gap-1 cursor-pointer transition active:scale-95"
              >
                <Users className="h-3.5 w-3.5 text-primary" />
                Ganti Akun Demo
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="py-3 px-2 border border-red-200 bg-red-50 hover:bg-red-100 rounded-xl text-[10px] font-extrabold text-red-650 flex items-center justify-center gap-1 cursor-pointer transition active:scale-95"
              >
                <LogOut className="h-3.5 w-3.5 text-red-500" />
                Logout/Keluar
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* FIXED BOTTOM NAVIGATION BAR WITH ACTIVE PROFILE BUTTON */}
      <BottomNavigation currentScreen="profil" onNavigate={onNavigate} />

    </div>
  );
}
