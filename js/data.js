const ADV={
tm1:['Mulai konsumsi asam folat 400–600 mcg/hari.','Mual: makan porsi kecil tapi sering, hindari makanan berbau tajam.','Hindari rokok, alkohol, dan obat tanpa resep.','Lakukan kunjungan pertama dan USG untuk memastikan usia kehamilan.','Sumber: Kemenkes RI (Buku KIA), WHO ANC 2016'],
tm2:['Minum tablet tambah darah 1 tablet/hari.','Perbanyak protein (telur, ikan, tempe) dan kalsium (susu, ikan teri).','Jalan kaki ringan atau yoga hamil 20–30 menit, 3–5x/minggu.','Mulai rasakan dan catat gerakan janin.','Sumber: Kemenkes RI, WHO Physical Activity Guidelines 2020'],
tm3:['Tidur miring ke kiri, tinggikan kaki saat istirahat.','Hitung gerakan janin tiap hari; segera periksa jika berkurang.','Siapkan tas persalinan, transportasi, dan fasilitas kesehatan tujuan.','Kenali tanda persalinan: kontraksi teratur, keluar lendir darah, ketuban pecah.','Sumber: Kemenkes RI, WHO ANC 2016'],
nifas:['Istirahat cukup, tidur saat bayi tidur.','Menyusui sesuai kebutuhan bayi; tambah protein dan cairan.','Lakukan 4x kunjungan nifas (KF) sesuai jadwal bidan/dokter.','Segera periksa bila perdarahan banyak, demam, nyeri perut hebat, atau luka jahitan bernanah.','Mulai senam nifas ringan setelah dibolehkan tenaga kesehatan.','Sumber: Kemenkes RI, WHO Postnatal Care 2022'],
b0:['ASI eksklusif sampai usia 6 bulan tanpa tambahan makanan/minuman lain.','Timbang dan ukur panjang badan tiap bulan di Posyandu.','Lengkapi imunisasi dasar sesuai jadwal.','Ajak bayi bicara, tatap mata, dan beri waktu tengkurap (tummy time).','Sumber: Kemenkes RI, IDAI, WHO'],
b6:['Mulai MPASI usia 6 bulan, kaya protein hewani dan zat besi.','Lanjutkan ASI hingga 2 tahun atau lebih.','Pantau pertumbuhan tiap bulan untuk mencegah stunting.','Lengkapi imunisasi dasar dan lanjutan.','Sumber: WHO Complementary Feeding, Kemenkes RI, IDAI'],
bal:['Variasikan menu: protein hewani, sayur, buah tiap hari.','Pantau tinggi dan berat badan rutin di Posyandu.','Sumber: Kemenkes RI'],
pra:['Gizi seimbang (Isi Piringku): karbohidrat, protein, sayur, buah, batasi gula.','Tidur 10–13 jam/hari (usia 3–5 tahun).','Batasi layar maksimal 1 jam/hari, aktif bergerak minimal 180 menit/hari.','Periksa gigi berkala dan lengkapi imunisasi lanjutan.','Sumber: WHO Guidelines on Physical Activity, Sedentary Behaviour and Sleep for under 5s (2019), Kemenkes RI']};

function phases(u){const r=[],i=u.ibu;
if(i){const d=i.lahir?Math.round((new Date(new Date().toDateString())-pdt(i.lahir))/DAY)+1:-1;
 if(i.lahir&&d>=1&&d<=42)r.push({k:'nifas',t:'Nifas',d:`Hari ke-${d} dari 42`,adv:ADV.nifas,p:d/42});
 if(i.hpht&&(!i.lahir||new Date(i.hpht)>new Date(i.lahir))){const w=wk(i.hpht);
  if(w>=0&&w<=42){const tm=w<=13?1:w<=28?2:3;r.push({k:'hamil',t:'Kehamilan',d:`Minggu ke-${w} (bulan ke-${Math.min(9,Math.floor(w/4.345)+1)}) · Trimester ${tm}`,adv:ADV['tm'+tm],p:w/40,w})}}}
(u.anak||[]).forEach(a=>{const m=mo(a.lahir);
 if(m<24)r.push({k:'bayi',t:'Bayi: '+a.nama,d:`${m} bulan`,adv:m<6?ADV.b0:ADV.b6,p:m/23,a});
 else if(m<36)r.push({k:'bal',t:'Balita: '+a.nama,d:`${m} bulan`,adv:ADV.bal,p:0,a});
 else if(m<84)r.push({k:'pra',t:'Prasekolah: '+a.nama,d:`${Math.floor(m/12)} th ${m%12} bln`,adv:ADV.pra,p:(m-36)/48,a})});
return r}