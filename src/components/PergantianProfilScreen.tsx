import React, { useState, useRef } from 'react';
import { ArrowLeft, Camera, RefreshCw, Trash2, CheckCircle, Home, User as UserIcon, HelpCircle } from 'lucide-react';
import { Screen, User } from '../types';
import UserAvatar from './UserAvatar';
import BottomNavigation from './BottomNavigation';

interface PergantianProfilScreenProps {
  onNavigate: (target: Screen) => void;
  user: User;
  onUpdateUser: (userData: Partial<User>) => void;
}

export default function PergantianProfilScreen({ 
  onNavigate, 
  user, 
  onUpdateUser 
}: PergantianProfilScreenProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [successMsg, setSuccessMsg] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsProcessing(true);
      const reader = new FileReader();
      reader.onload = () => {
        const base64Data = reader.result as string;
        onUpdateUser({ profilePhotoUrl: base64Data }); // Persist to main state
        setIsProcessing(false);
        setSuccessMsg('Foto asli Anda berhasil dipasang sebagai profil!');
        setTimeout(() => setSuccessMsg(''), 4000);
      };
      reader.onerror = () => {
        setIsProcessing(false);
        alert('Gagal membaca fail foto. Silakan coba fail lain.');
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    if (window.confirm('Apakah Anda ingin menghapus foto saat ini dan kembali ke ilustrasi vektor trademark kami?')) {
      onUpdateUser({ profilePhotoUrl: undefined });
      setSuccessMsg('Kembali menggunakan ilustrasi vektor trademark.');
      setTimeout(() => setSuccessMsg(''), 4000);
    }
  };

  const selectPresetProfile = (name: string, email: string, phone: string, points: number, rupiah: number, photoUrl?: string) => {
    onUpdateUser({
      name,
      email,
      phone,
      points,
      rupiah,
      profilePhotoUrl: photoUrl
    });
    setSuccessMsg(`Berhasil berganti ke profil pengguna: ${name}`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div id="pergantian_profil_container" className="min-h-screen bg-bg-eco flex flex-col justify-between pb-24 relative font-sans">
      
      {/* Header */}
      <div>
        <header className="sticky top-0 bg-white border-b border-slate-100 px-5 py-4 flex items-center gap-3.5 z-20">
          <button 
            onClick={() => onNavigate('beranda')}
            className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center hover:bg-slate-100 text-ink-dark transition active:scale-95 cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="font-extrabold text-sm text-ink-dark leading-tight">Pergantian & Sunting Profil</h1>
            <p className="text-[10px] text-on-surface-variant font-medium">Ubah foto asli atau ganti identitas Anda</p>
          </div>
        </header>

        {/* Success Alert Banner */}
        {successMsg && (
          <div className="mx-5 mt-4 bg-emerald-50 border border-emerald-100 text-primary p-3.5 rounded-2xl text-[10px] font-bold flex items-center gap-2.5 animate-fade-in shadow-sm">
            <CheckCircle className="h-4.5 w-4.5 shrink-0 text-primary" />
            <p>{successMsg}</p>
          </div>
        )}

        {/* Dynamic Preview Section */}
        <section className="px-5 mt-5 flex flex-col items-center">
          <div className="bg-white border border-slate-150 rounded-3xl p-6 shadow-md w-full flex flex-col items-center text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-green-600 animate-pulse" />
            
            {/* Giant Profile Bubble with camera overlay */}
            <div className="relative mt-2">
              <UserAvatar user={user} size="xl" className="border-4 border-emerald-600 scale-110 shadow-lg" />
              
              <button 
                onClick={() => fileInputRef.current?.click()}
                disabled={isProcessing}
                className="absolute -bottom-1 -right-1 w-10 h-10 rounded-full bg-primary hover:bg-primary-dark text-white flex items-center justify-center border-3 border-white shadow-md transition active:scale-90 cursor-pointer disabled:opacity-50"
                title="Pilih foto asli dari perangkat Anda"
              >
                <Camera className="h-4.5 w-4.5" />
              </button>
            </div>

            <input 
              type="file"
              ref={fileInputRef}
              onChange={handlePhotoUpload}
              accept="image/*"
              className="hidden"
            />

            <h2 className="text-base font-black text-ink-dark mt-6 leading-tight">{user.name}</h2>
            <p className="text-xs text-on-surface-variant font-bold mt-1 tracking-wide">{user.email}</p>
            <p className="text-[10px] bg-slate-50 text-slate-500 border border-slate-100 font-extrabold px-3 py-1 rounded-full mt-3 uppercase tracking-wider">
              {user.profilePhotoUrl ? 'Menggunakan Foto Asli' : 'Menggunakan Vektor Trademark'}
            </p>

            {/* Quick Action Buttons */}
            <div className="mt-5 pt-5 border-t border-slate-100 w-full grid grid-cols-2 gap-3">
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isProcessing}
                className="bg-primary hover:bg-primary-dark text-white font-extrabold text-[11px] py-3 px-2 rounded-xl flex items-center justify-center gap-1.5 transition active:scale-95 shadow-sm cursor-pointer disabled:opacity-50"
              >
                <Camera className="h-4 w-4" />
                {isProcessing ? 'Memuat...' : 'Unggah Foto'}
              </button>

              <button
                onClick={removePhoto}
                disabled={!user.profilePhotoUrl}
                className="border border-red-200 bg-red-50 hover:bg-red-100 text-red-650 font-extrabold text-[11px] py-3 px-2 rounded-xl flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Trash2 className="h-4 w-4" />
                Batal Foto
              </button>
            </div>
          </div>
        </section>

        {/* DEMO SWAP IDENTITIES SECTION */}
        <section className="px-5 mt-6">
          <div className="bg-white border border-slate-150 rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
              <span className="text-base">🔄</span>
              <div>
                <h3 className="text-xs font-extrabold text-ink-dark uppercase tracking-wider">Ganti Akun & Presets</h3>
                <p className="text-[9px] text-slate-400 font-medium">Uji coba perpindahan dengan data berbeda</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {/* Preset 1: Alex Johnson (Active default) */}
              <button
                onClick={() => selectPresetProfile(
                  'Alex Johnson', 
                  'kenzen018@gmail.com', 
                  '+62 821-5555-1212', 
                  12450, 
                  249000
                )}
                className={`w-full p-3 border rounded-2xl flex items-center justify-between text-left transition active:scale-98 cursor-pointer ${
                  user.name === 'Alex Johnson' 
                    ? 'border-emerald-500 bg-emerald-50/40 text-emerald-950 ring-1 ring-emerald-400' 
                    : 'border-slate-150 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center font-bold text-xs text-primary">
                    AJ
                  </div>
                  <div>
                    <h4 className="text-xs font-bold leading-none">Alex Johnson</h4>
                    <p className="text-[9px] text-slate-400 font-medium mt-1">kenzen018@gmail.com • 12.450 pts</p>
                  </div>
                </div>
                {user.name === 'Alex Johnson' && (
                  <span className="text-[10px] font-black text-emerald-600 bg-emerald-100 leading-none py-1 px-2 rounded-full uppercase">Aktif</span>
                )}
              </button>

              {/* Preset 2: Budi Santoso */}
              <button
                onClick={() => selectPresetProfile(
                  'Budi Santoso', 
                  'budi.santoso@io.com', 
                  '+62 812-9999-8888', 
                  1200, 
                  32000
                )}
                className={`w-full p-3 border rounded-2xl flex items-center justify-between text-left transition active:scale-98 cursor-pointer ${
                  user.name === 'Budi Santoso' 
                    ? 'border-emerald-500 bg-emerald-50/40 text-emerald-950 ring-1 ring-emerald-400' 
                    : 'border-slate-150 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-xs text-indigo-600">
                    BS
                  </div>
                  <div>
                    <h4 className="text-xs font-bold leading-none">Budi Santoso</h4>
                    <p className="text-[9px] text-slate-400 font-medium mt-1">budi.santoso@io.com • 1.200 pts</p>
                  </div>
                </div>
                {user.name === 'Budi Santoso' && (
                  <span className="text-[10px] font-black text-emerald-600 bg-emerald-100 leading-none py-1 px-2 rounded-full uppercase">Aktif</span>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Small tips */}
        <section className="px-5 mt-4">
          <div className="bg-amber-50/80 border border-amber-250 rounded-2xl p-3.5 flex gap-2.5 items-start">
            <span className="text-base shrink-0">💡</span>
            <p className="text-[10px] font-semibold text-amber-900 leading-normal">
              Foto asli yang Anda unggah otomatis disimpan di memori sesi peramban dan akan merender gambar utama di halaman Masuk, Beranda dan Profil.
            </p>
          </div>
        </section>
      </div>

      {/* Navigation Footer */}
      <BottomNavigation currentScreen="pergantian_profil" onNavigate={onNavigate} />

    </div>
  );
}
