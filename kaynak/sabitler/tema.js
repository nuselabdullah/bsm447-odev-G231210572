// Aydınlık ve karanlık tema renk paletleri (Ghibli Doğa Paleti)
export const acikTema = {
  mod: 'acik',
  renkler: {
    birincil: '#245448',
    birincilKoyu: '#193C33',
    arkaPlan: '#F5F6F2',
    kart: '#FFFFFF',
    rozetArkaPlani: '#E4F0EC',
    vurgu: '#C57B27',
    vurguArkaPlan: '#FEF3E2',
    sekmeRozeti: '#C2410C',
    baslikMetni: '#13201C',
    altMetin: '#4A5B55',
    acikMetin: '#6E7F79',
    sinir: '#E2E7E0',
    yerTutucu: '#EAEFE9',
    yerTutucuIkon: '#8FA099',
    yesilArkaPlan: '#DCFCE7',
    yesilMetin: '#15803D',
    yesilSinir: '#86EFAC',
    hataArkaPlan: '#FEF2F2',
    hataSinir: '#FECACA',
    hataMetin: '#B91C1C',
    beyaz: '#FFFFFF',
  },
  bosluk: {
    kucuk: 8,
    orta: 16,
    buyuk: 24,
  },
  yaziBoyutu: {
    kucuk: 13,
    normal: 15,
    baslik: 26,
  },
  ortakMetin: {
    textAlign: 'center',
  },
};

export const koyuTema = {
  mod: 'koyu',
  renkler: {
    birincil: '#4FA88F',
    birincilKoyu: '#245448',
    arkaPlan: '#111916',
    kart: '#1A2622',
    rozetArkaPlani: '#1F352E',
    vurgu: '#F59E0B',
    vurguArkaPlan: '#382710',
    sekmeRozeti: '#EA580C',
    baslikMetni: '#F1F5F3',
    altMetin: '#B7C7C0',
    acikMetin: '#8BA098',
    sinir: '#2A3B35',
    yerTutucu: '#22312C',
    yerTutucuIkon: '#7E968D',
    yesilArkaPlan: '#143624',
    yesilMetin: '#86EFAC',
    yesilSinir: '#166534',
    hataArkaPlan: '#35191A',
    hataSinir: '#7F1D1D',
    hataMetin: '#FCA5A5',
    beyaz: '#FFFFFF',
  },
  bosluk: acikTema.bosluk,
  yaziBoyutu: acikTema.yaziBoyutu,
  ortakMetin: acikTema.ortakMetin,
};

// Varsayılan tema (mevcut importlarla uyumluluk için)
export const tema = acikTema;
