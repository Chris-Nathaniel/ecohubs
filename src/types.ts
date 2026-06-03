export type Screen = 
  | 'masuk' 
  | 'daftar' 
  | 'beranda' 
  | 'permintaan' 
  | 'voucher' 
  | 'keanggotaan' 
  | 'pelacakan'
  | 'profil'
  | 'riwayat'
  | 'pergantian_profil';

export type TransitionType = 'push' | 'push_back' | 'slide_up' | 'none';

export interface User {
  name: string;
  email: string;
  phone: string;
  points: number;
  rupiah: number;
  packageType: 'Gratis' | 'Pro';
  password?: string;
  address?: string;
  profilePhotoUrl?: string;
}

export interface WasteCategory {
  id: string;
  name: string;
  icon: string;
  pointsPerKg: number;
  description: string;
}

export interface Pickup {
  id: string;
  wasteTypes: string[];
  weightEstimate?: number;
  pointsEarned: number;
  rupiahEarned: number;
  status: 'Menunggu Driver' | 'Dalam Perjalanan' | 'Selesai' | 'Dibatalkan';
  address: string;
  dateTime: string;
  etaMinutes: number;
  driverName: string;
  driverRating: number;
  vehicleNo: string;
  vehicleType: string;
}

export interface Voucher {
  id: string;
  title: string;
  provider: string;
  pointCost: number;
  valueDescription: string;
  category: 'Belanja' | 'Transportasi' | 'Listrik / PLN' | 'Sembako';
  imagePlaceholderColor: string;
  code?: string;
  isRedeemed?: boolean;
}
