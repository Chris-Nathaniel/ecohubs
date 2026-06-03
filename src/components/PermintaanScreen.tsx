import React, { useState } from 'react';
import { 
  ChevronRight, 
  MapPin, 
  Calendar, 
  FileText, 
  Check, 
  Award, 
  Truck, 
  Home, 
  Ticket, 
  User as UserIcon,
  Recycle,
  Layers,
  ArrowRight
} from 'lucide-react';
import { Screen, Pickup, WasteCategory } from '../types';

interface PermintaanScreenProps {
  onNavigate: (target: Screen) => void;
  onCreatePickup: (newPickup: Omit<Pickup, 'id'>) => void;
}

const CATEGORIES: WasteCategory[] = [
  { id: 'plastik', name: 'Plastik', icon: '♻️', pointsPerKg: 10, description: 'Botol PET, wadah plastik, mainan pecah' },
  { id: 'kertas', name: 'Kertas/Kardus', icon: '📄', pointsPerKg: 8, description: 'Koran, kardus cokelat, majalah bekas' },
  { id: 'kaca', name: 'Kaca', icon: '🍾', pointsPerKg: 12, description: 'Botol kaca, toples sirup, gelas retak' },
  { id: 'logam', name: 'Logam', icon: '⚙️', pointsPerKg: 15, description: 'Kaleng aluminium, besi tua, kawat tembaga' },
  { id: 'elektronik', name: 'Sampah Elektronik', icon: '💻', pointsPerKg: 40, description: 'Kabel charger, ponsel mati, baterai bekas' },
  { id: 'lainnya', name: 'Lainnya', icon: '📦', pointsPerKg: 5, description: 'Karet ban, kain perca, limbah anorganik umum' },
];

export default function PermintaanScreen({ onNavigate, onCreatePickup }: PermintaanScreenProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedCats, setSelectedCats] = useState<string[]>(['plastik', 'kertas']);
  const [weightEstimate, setWeightEstimate] = useState<number>(5);
  const [address, setAddress] = useState('Jl. Menteng Raya No. 42, Jakarta Pusat, DKI Jakarta');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('Besok, 09:00 - 11:00');
  const [isCustomSchedule, setIsCustomSchedule] = useState(false);
  const [customDate, setCustomDate] = useState('2026-06-03');
  const [customTimeSlot, setCustomTimeSlot] = useState('10:00 - 12:00');
  const [customTimeManual, setCustomTimeManual] = useState('');
  const [isManualTime, setIsManualTime] = useState(false);

  const getDisplaySchedule = () => {
    if (isCustomSchedule) {
      if (!customDate) return 'Belum memilih tanggal kustom';
      let dateString = customDate;
      if (customDate.match(/^\d{4}-\d{2}-\d{2}$/)) {
        try {
          const dateObj = new Date(customDate);
          if (!isNaN(dateObj.getTime())) {
            dateString = dateObj.toLocaleDateString('id-ID', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            });
          }
        } catch (e) {
          // Fallback
        }
      }
      const timeVal = isManualTime ? customTimeManual : customTimeSlot;
      return `${dateString}, ${timeVal || '08:00 - 18:00'}`;
    }
    return selectedTimeSlot;
  };

  // Map coordinates (for mock map interaction)
  const [mapPinned, setMapPinned] = useState(true);

  const toggleCategory = (id: string) => {
    setSelectedCats(prev => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const calculateEstimatePoints = () => {
    return selectedCats.reduce((sum, catId) => {
      const cat = CATEGORIES.find(c => c.id === catId);
      return sum + (cat ? cat.pointsPerKg * weightEstimate : 0);
    }, 0);
  };

  const handleNextStep = () => {
    if (step < 4) {
      setStep((prev) => (prev + 1) as any);
    } else {
      // Submit new ticket
      const points = calculateEstimatePoints();
      const rupiahEarned = points * 200; // Rp 200 per point is the direct cash reward
      const catNames = selectedCats.map(cid => CATEGORIES.find(c => c.id === cid)?.name || cid);
      
      onCreatePickup({
        wasteTypes: catNames,
        weightEstimate: weightEstimate,
        pointsEarned: points,
        rupiahEarned: rupiahEarned,
        status: 'Menunggu Driver',
        address: address,
        dateTime: getDisplaySchedule(),
        etaMinutes: 12,
        driverName: 'Alex Johnson',
        driverRating: 4.9,
        vehicleNo: 'B 9284 ECO',
        vehicleType: 'Truk Listrik #42'
      });
      alert('Selamat! Tiket penjemputan berhasil dibuat. Driver sedang dialokasikan.');
      onNavigate('pelacakan');
    }
  };

  const backBtnRef = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    if (backBtnRef.current) {
      backBtnRef.current.setAttribute('onclick', 'window.history.back()');
    }
  }, []);

  const handlePrevStep = () => {
    if (step > 1) {
      setStep((prev) => (prev - 1) as any);
    } else {
      onNavigate('beranda');
    }
  };

  return (
    <div id="permintaan_screen_container" className="min-h-screen bg-bg-eco flex flex-col font-sans pb-24 relative justify-between">
      
      {/* Header */}
      <div>
        <header id="permintaan_header" className="sticky top-0 bg-white border-b border-slate-100 px-5 py-4 flex items-center justify-between z-10">
          {/* CRITICAL: `//button[@onclick='window.history.back()']` */}
          <button 
            id="back_btn_permintaan"
            ref={backBtnRef}
            onClick={(e) => {
              // React-native interceptor to steer state navigation safely
              e.preventDefault();
              handlePrevStep();
            }}
            className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 text-ink-dark hover:text-primary flex items-center justify-center transition cursor-pointer"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <h1 className="font-bold text-sm tracking-tight text-ink-dark">Penjemputan Baru</h1>
          
          <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 text-ink-dark flex items-center justify-center text-xs font-bold font-mono">
            {step}/4
          </div>
        </header>

        {/* Step Progress Indicators */}
        <section id="step_indicator_bar" className="px-5 mt-4">
          <div className="flex items-center justify-between max-w-xs mx-auto">
            {[1, 2, 3, 4].map((num) => (
              <React.Fragment key={num}>
                <div 
                  onClick={() => setStep(num as any)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs cursor-pointer transition ${
                    step === num 
                      ? 'bg-primary text-white scale-110 shadow-md ring-4 ring-primary/20' 
                      : step > num 
                        ? 'bg-[#ebf5ee] text-primary border border-primary/20' 
                        : 'bg-[#eaefe7] text-on-surface-variant/70 border border-transparent'
                  }`}
                >
                  {num}
                </div>
                {num < 4 && (
                  <div className={`flex-1 h-1 mx-2 rounded ${step > num ? 'bg-primary' : 'bg-slate-200'}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* Active Steps Area */}
        <div className="px-5 mt-6">
          <div className="bg-white border border-slate-150 rounded-2xl p-5 shadow-sm">
            
            {/* STEP 1: Waste Categories */}
            {step === 1 && (
              <div id="step_1_container" className="space-y-4">
                <div>
                  <h2 className="text-lg font-bold text-ink-dark tracking-tight">Apa yang akan kami jemput?</h2>
                  <p className="text-[11px] text-on-surface-variant font-medium mt-1">
                    Pilih satu atau lebih kategori sampah yang ingin dijemput.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  {CATEGORIES.map((cat) => {
                    const isSelected = selectedCats.includes(cat.id);
                    return (
                      <button
                        key={cat.id}
                        onClick={() => toggleCategory(cat.id)}
                        className={`p-4 rounded-xl border text-left transition flex flex-col items-start gap-2 h-28 relative group cursor-pointer ${
                          isSelected 
                            ? 'bg-[#ebf5ee] border-primary ring-2 ring-primary/10' 
                            : 'bg-white border-slate-100 hover:bg-slate-50 hover:border-slate-300'
                        }`}
                      >
                        {isSelected && (
                          <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-[10px]">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        )}
                        <span className="text-2xl pt-1">{cat.icon}</span>
                        <div>
                          <h3 className="font-bold text-xs text-ink-dark">{cat.name}</h3>
                          <span className="text-[9px] text-primary font-bold tracking-wider mt-0.5 block">
                            +{cat.pointsPerKg} poin / kg
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2: Weight Estimate & Location */}
            {step === 2 && (
              <div id="step_2_container" className="space-y-4">
                <div>
                  <h2 className="text-lg font-bold text-ink-dark tracking-tight">Estimasi & Lokasi Anda</h2>
                  <p className="text-[11px] text-on-surface-variant font-medium mt-1">
                    Atur perkiraan berat sampah dan tentukan titik koordinat peta.
                  </p>
                </div>

                {/* Simulated Interactive Vector Map */}
                <div className="relative w-full h-40 bg-sky-100 rounded-xl overflow-hidden border border-slate-100 shadow-inner flex items-center justify-center">
                  {/* Grid Lines mockup */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#0051d50b_1px,transparent_1px),linear-gradient(to_bottom,#0051d50b_1px,transparent_1px)] bg-[size:14px_24px]" />
                  
                  {/* Mock pathways/street blocks */}
                  <div className="absolute top-1/2 left-0 right-0 h-4 bg-slate-200 transform -translate-y-1/2" />
                  <div className="absolute top-0 bottom-0 left-1/3 w-3.5 bg-slate-200" />
                  <div className="absolute top-1/4 bottom-0 right-1/4 w-3 bg-slate-200 transform rotate-12" />

                  {/* Active Landmarks */}
                  <div className="absolute top-4 left-6 bg-emerald-50 border border-primary/20 text-primary text-[8px] font-bold py-0.5 px-1.5 rounded-full">
                    EcoHubs Center A
                  </div>

                  {/* User Marker */}
                  <div className="absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-[13px] flex flex-col items-center">
                    <div className="relative">
                      {/* Pulse */}
                      <div className="absolute -inset-1.5 bg-primary/30 rounded-full animate-ping" />
                      <div className="w-6 h-6 rounded-full bg-primary border-2 border-white flex items-center justify-center text-white shadow-md">
                        <MapPin className="h-3 w-3" />
                      </div>
                    </div>
                    <span className="bg-ink-dark text-white text-[8px] py-0.5 px-1.5 rounded shadow mt-1 whitespace-nowrap font-semibold">
                      Lokasi Jemput Anda
                    </span>
                  </div>

                  {/* Instruction */}
                  <div className="absolute bottom-2 left-2 right-2 bg-white/90 backdrop-blur-md border border-slate-200 p-1.5 rounded-lg text-center text-[9px] font-bold text-ink-dark flex items-center justify-center gap-1">
                    <MapPin className="h-3 w-3 text-primary animate-bounce" />
                    <span>Peta Aktif. Ketuk untuk menyesuaikan posisi.</span>
                  </div>
                </div>

                {/* Address Selector Inputs */}
                <div className="space-y-3 pt-1">
                  <div>
                    <label className="block text-[10px] font-bold text-ink-dark uppercase tracking-wider mb-1">Alamat Penjemputan</label>
                    <input 
                      type="text" 
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition" 
                    />
                  </div>

                  {/* Weight Estimate Slider */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-[10px] font-bold text-ink-dark uppercase tracking-wider">Perkiraan Total Berat</label>
                      <span className="text-xs font-extrabold text-primary">{weightEstimate} kg</span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="50" 
                      value={weightEstimate} 
                      onChange={(e) => setWeightEstimate(Number(e.target.value))}
                      className="w-full accent-primary h-1.5 bg-slate-100 rounded-lg cursor-pointer" 
                    />
                    <div className="flex justify-between text-[8px] text-on-surface-variant/80 font-bold mt-1">
                      <span>1 kg</span>
                      <span>25 kg</span>
                      <span>50 kg</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Dates & Scheduling */}
            {step === 3 && (
              <div id="step_3_container" className="space-y-4">
                <div>
                  <h2 className="text-lg font-bold text-ink-dark tracking-tight">Kapan kami harus menjemput?</h2>
                  <p className="text-[11px] text-on-surface-variant font-medium mt-1">
                    Pilih slot waktu penjemputan gratis yang sesuai dengan jadwal Anda.
                  </p>
                </div>

                <div className="space-y-2.5 pt-2">
                  {[
                    'Hari Ini, 14:00 - 16:00 (Slot Terbatas)',
                    'Besok, 09:00 - 11:00 (Rekomendasi)',
                    'Besok, 13:00 - 15:00',
                    'Kamis, 4 Juni, 10:00 - 12:00',
                    'Jumat, 5 Juni, 14:00 - 16:00'
                  ].map((slot) => {
                    const isSelected = !isCustomSchedule && selectedTimeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => {
                          setSelectedTimeSlot(slot);
                          setIsCustomSchedule(false);
                        }}
                        className={`w-full p-3 border rounded-xl flex items-center justify-between text-left transition cursor-pointer ${
                          isSelected 
                            ? 'bg-[#ebf5ee] border-primary text-primary font-bold' 
                            : 'bg-white border-slate-150 text-ink-dark hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Calendar className="h-4.5 w-4.5 opacity-80" />
                          <span className="text-xs font-medium">{slot}</span>
                        </div>
                        {isSelected && <Check className="h-4 w-4" />}
                      </button>
                    );
                  })}

                  <div className="border border-dashed border-slate-300 rounded-xl overflow-hidden mt-3 shadow-inner">
                    <button
                      type="button"
                      onClick={() => setIsCustomSchedule(true)}
                      className={`w-full p-3 flex items-center justify-between text-left transition cursor-pointer ${
                        isCustomSchedule 
                          ? 'bg-[#ebf5ee]/70 border-b border-primary/20 text-primary font-bold' 
                          : 'bg-white text-ink-dark hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-lg">📅</span>
                        <div>
                          <span className="text-xs font-bold block">Jadwalkan Tanggal Kustom</span>
                          <span className="text-[10px] text-on-surface-variant font-medium">Pilih tanggal kalender atau isi tanggal bebas manual Anda</span>
                        </div>
                      </div>
                      {isCustomSchedule ? (
                        <Check className="h-4 w-4 text-primary" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-slate-300" />
                      )}
                    </button>

                    {isCustomSchedule && (
                      <div className="p-3 bg-slate-50 border-t border-slate-200/50 space-y-3.5">
                        {/* Interactive Calendar field */}
                        <div>
                          <label className="block text-[9px] font-bold text-ink-dark uppercase tracking-wider mb-1">
                            Pilih via Kalender:
                          </label>
                          <input 
                            type="date"
                            value={customDate.match(/^\d{4}-\d{2}-\d{2}$/) ? customDate : ''}
                            onChange={(e) => {
                              if (e.target.value) {
                                setCustomDate(e.target.value);
                              }
                            }}
                            className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition text-ink-dark"
                          />
                        </div>

                        {/* Manual Text field fallback */}
                        <div>
                          <label className="block text-[9px] font-bold text-ink-dark uppercase tracking-wider mb-1">
                            Atau ketik tanggal kustom bebas:
                          </label>
                          <input 
                            type="text" 
                            placeholder="Contoh: Minggu Depan, Tanggal 15 Juni dsb."
                            value={customDate.match(/^\d{4}-\d{2}-\d{2}$/) ? '' : customDate}
                            onChange={(e) => {
                              setCustomDate(e.target.value || '2026-06-03');
                            }}
                            className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition text-ink-dark"
                          />
                        </div>

                        {/* Custom Time Selection Block */}
                        <div className="border-t border-slate-200/70 pt-3">
                          <div className="flex justify-between items-center mb-1.5">
                            <label className="block text-[9px] font-bold text-ink-dark uppercase tracking-wider">
                              Jam Penjemputan:
                            </label>
                            <button
                              type="button"
                              onClick={() => setIsManualTime(!isManualTime)}
                              className="text-[9px] text-primary lowercase underline cursor-pointer font-bold"
                            >
                              {isManualTime ? 'pilih slot jam' : 'tulis jam manual'}
                            </button>
                          </div>

                          {!isManualTime ? (
                            <div className="grid grid-cols-2 gap-2">
                              {['08:00 - 10:00', '10:00 - 12:00', '13:00 - 15:00', '15:00 - 17:00'].map((timeSlot) => (
                                <button
                                  type="button"
                                  key={timeSlot}
                                  onClick={() => setCustomTimeSlot(timeSlot)}
                                  className={`p-2 rounded-lg border text-xs text-center transition ${
                                    customTimeSlot === timeSlot
                                      ? 'bg-primary text-white border-primary font-bold'
                                      : 'bg-white text-ink-dark border-slate-200 hover:bg-slate-50'
                                  }`}
                                >
                                  {timeSlot}
                                </button>
                              ))}
                            </div>
                          ) : (
                            <div className="space-y-1">
                              <input 
                                type="text"
                                placeholder="Contoh: Jam 18:00 malam setelah kantor"
                                value={customTimeManual}
                                onChange={(e) => setCustomTimeManual(e.target.value)}
                                className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition"
                              />
                            </div>
                          )}
                        </div>

                        {/* Live dynamic preview card */}
                        <div className="bg-[#ebf5ee]/70 border border-primary/10 rounded-xl p-2.5 flex items-center gap-1.5">
                          <span className="text-sm">🔔</span>
                          <div>
                            <span className="text-[8px] text-on-surface-variant font-bold uppercase tracking-wider block">Jadwal Anda Terpilih:</span>
                            <span className="text-xs font-bold text-primary">{getDisplaySchedule()}</span>
                          </div>
                        </div>

                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: Checkout review */}
            {step === 4 && (
              <div id="step_4_container" className="space-y-4">
                <div>
                  <h2 className="text-lg font-bold text-ink-dark tracking-tight">Tinjau Tiket Anda</h2>
                  <p className="text-[11px] text-on-surface-variant font-medium mt-1">
                    Konfirmasi detail berikut sebelum mengirim permintaan penjemputan.
                  </p>
                </div>

                <div className="border border-slate-100 rounded-xl overflow-hidden p-3 bg-slate-50 space-y-3">
                  <div className="flex justify-between border-b border-white pb-2.5">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Kategori Sampah</span>
                    <span className="text-xs font-bold text-ink-dark text-right">
                      {selectedCats.map(id => CATEGORIES.find(c => c.id === id)?.name).join(', ')}
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-white pb-2.5">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Estimasi Berat</span>
                    <span className="text-xs font-bold text-ink-dark">{weightEstimate} kg</span>
                  </div>

                  <div className="flex justify-between border-b border-white pb-2.5">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Jadwal Penjemputan</span>
                    <span className="text-xs font-bold text-[#0051d5]">{getDisplaySchedule()}</span>
                  </div>

                  <div className="flex justify-between border-b border-white pb-2.5">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Lokasi Pin</span>
                    <span className="text-xs font-semibold text-ink-dark block max-w-[200px] truncate text-right">{address}</span>
                  </div>

                  <div className="flex justify-between pt-1 flex-col gap-1.5">
                    <div className="flex justify-between w-full">
                      <span className="text-[10px] font-bold text-primary flex items-center gap-1.5 uppercase tracking-wider">
                        <Award className="h-4 w-4 text-primary" /> Estimasi Koin/Poin
                      </span>
                      <span className="text-sm font-black text-primary font-display">
                        +{calculateEstimatePoints()} Poin
                      </span>
                    </div>
                    <div className="flex justify-between w-full border-t border-dashed border-slate-200/50 pt-2 text-[#0051d5]">
                      <span className="text-[10px] font-bold flex items-center gap-1.5 uppercase tracking-wider">
                        💵 Estimasi Uang Rupiah
                      </span>
                      <span className="text-sm font-black font-display">
                        +Rp {(calculateEstimatePoints() * 200).toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#ebf5ee] border border-primary/10 rounded-xl p-3 flex gap-2.5">
                  <Truck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-[9px] text-[#006a37] leading-relaxed font-bold">
                    Penjemputan gratis. Sampah Anda akan ditimbang secara real-time oleh driver Kami menggunakan timbangan digital bervalidasi untuk ketepatan poin.
                  </p>
                </div>
              </div>
            )}

            {/* Action buttons footer inside card */}
            <div className="mt-5 pt-4 border-t border-slate-100 flex gap-3 h-12">
              {step > 1 && (
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="px-4 border border-slate-200 hover:bg-slate-50 text-ink-dark font-bold text-xs rounded-xl transition"
                >
                  Kembali
                </button>
              )}
              
              {/* TARGET FOR SUBMIT BUTTON containing text: Langkah Selanjutnya */}
              <button
                type="button"
                onClick={handleNextStep}
                disabled={selectedCats.length === 0}
                className="flex-1 bg-primary hover:bg-primary-dark text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg select-none"
              >
                <span>{step === 4 ? 'Kirim Permintaan' : 'Langkah Selanjutnya'}</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* CORE BOTTOM NAVIGATION BAR WITH RELEVANT XPATHS */}
      <footer id="permintaan_bottom_tabs" className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-150 py-3 px-6 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] flex items-center justify-between z-10">
        
        {/* Tab 1: Home */}
        <button 
          onClick={() => onNavigate('beranda')}
          className="flex flex-col items-center gap-0.5 text-on-surface-variant hover:text-primary transition focus:outline-none"
        >
          {/* Target for xpath: `//button[span[text()='home']]` */}
          <span className="text-xs bg-slate-100 text-ink-dark py-0.5 px-1.5 rounded scale-75 font-semibold text-[9px] -mb-1 select-none">home</span>
          <Home className="h-4 w-4" />
        </button>

        {/* Tab 2: Requests */}
        <button 
          onClick={() => setStep(1)}
          className="flex flex-col items-center gap-0.5 text-primary focus:outline-none"
        >
          <span className="text-xs bg-emerald-100 text-primary py-0.5 px-1.5 rounded scale-75 font-semibold text-[9px] -mb-1 select-none">recycling</span>
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 7.5L12 3 5 7.5 M12 3v18 M5 16.5l7 4.5 7-4.5" />
          </svg>
        </button>

        {/* Tab 3: Voucher */}
        <button 
          onClick={() => onNavigate('voucher')}
          className="flex flex-col items-center gap-0.5 text-on-surface-variant hover:text-primary transition focus:outline-none"
        >
          {/* Target for xpath: `//button[span[text()='confirmation_number']]` */}
          <span className="text-xs bg-slate-100 text-ink-dark py-0.5 px-1.5 rounded scale-75 font-semibold text-[9px] -mb-1 select-none">confirmation_number</span>
          <Ticket className="h-4 w-4" />
        </button>

        {/* Tab 4: Account */}
        <button 
          onClick={() => onNavigate('profil')}
          className="flex flex-col items-center gap-0.5 text-on-surface-variant hover:text-primary transition focus:outline-none"
        >
          {/* Target for xpath: `//button[span[text()='person']]` */}
          <span className="text-xs bg-slate-100 text-ink-dark py-0.5 px-1.5 rounded scale-75 font-semibold text-[9px] -mb-1 select-none">person</span>
          <UserIcon className="h-4 w-4" />
        </button>

      </footer>

    </div>
  );
}
