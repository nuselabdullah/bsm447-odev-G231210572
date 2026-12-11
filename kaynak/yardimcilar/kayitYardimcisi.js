/**
 * Kaydedilen filmler listesini API'deki benzersiz `id` alanına göre tekilleştirir.
 * Aynı film kimliği birden fazla kez geçerse yalnızca ilkini korur.
 *
 * @param {Array} filmListesi - Kontrol edilecek film dizisi
 * @returns {Array} Tekilleştirilmiş geçerli film dizisi
 */
export const filmleriTekillestir = (filmListesi) => {
  if (!Array.isArray(filmListesi)) {
    return [];
  }

  const gorulenKimlikler = new Set();
  const tekilListe = [];

  for (const film of filmListesi) {
    if (!film || !film.id) {
      continue;
    }

    const kimlik = String(film.id);
    if (!gorulenKimlikler.has(kimlik)) {
      gorulenKimlikler.add(kimlik);
      tekilListe.push(film);
    }
  }

  return tekilListe;
};

/**
 * Verilen film kimliğinin (`id`) kayıtlı listede bulunup bulunmadığını kontrol eder.
 *
 * @param {Array} kaydedilenFilmler - Mevcut kayıtlı filmler listesi
 * @param {string} filmId - Kontrol edilecek filmin API id değeri
 * @returns {boolean} Film zaten kayıtlıysa true
 */
export const filmKayitliMi = (kaydedilenFilmler, filmId) => {
  if (!Array.isArray(kaydedilenFilmler) || !filmId) {
    return false;
  }

  const arananKimlik = String(filmId);
  return kaydedilenFilmler.some((film) => String(film?.id) === arananKimlik);
};

/**
 * Yeni bir filmi, aynı `id` listede yoksa listenin başına ekler.
 * Daha önce kaydedilmişse listeyi değiştirmeden geri döndürür.
 *
 * @param {Array} mevcutListe - Mevcut kaydedilen filmler
 * @param {Object} yeniFilm - Kaydedilecek film objesi (id alanı zorunlu)
 * @returns {{ yeniListe: Array, eklendiMi: boolean }}
 */
export const listeyeFilmEkle = (mevcutListe, yeniFilm) => {
  const guvenliListe = filmleriTekillestir(mevcutListe);

  if (!yeniFilm || !yeniFilm.id) {
    return { yeniListe: guvenliListe, eklendiMi: false };
  }

  if (filmKayitliMi(guvenliListe, yeniFilm.id)) {
    return { yeniListe: guvenliListe, eklendiMi: false };
  }

  return {
    yeniListe: [yeniFilm, ...guvenliListe],
    eklendiMi: true,
  };
};

/**
 * Verilen film kimliğine (`id`) sahip filmi listeden çıkarır.
 *
 * @param {Array} mevcutListe - Mevcut kaydedilen filmler
 * @param {string} filmId - Çıkarılacak filmin API id değeri
 * @returns {{ yeniListe: Array, cikarildiMi: boolean }}
 */
export const listedenFilmCikar = (mevcutListe, filmId) => {
  const guvenliListe = filmleriTekillestir(mevcutListe);

  if (!filmId) {
    return { yeniListe: guvenliListe, cikarildiMi: false };
  }

  const silinecekKimlik = String(filmId);
  const yeniListe = guvenliListe.filter(
    (film) => String(film?.id) !== silinecekKimlik
  );

  return {
    yeniListe,
    cikarildiMi: yeniListe.length !== guvenliListe.length,
  };
};

/**
 * Ek Kural 10 (Sekme rozeti): Kayıt varsa sayıyı, hiç kayıt yoksa undefined döndürür.
 * React Navigation Bottom Tab `tabBarBadge` alanı undefined aldığında rozeti gizler.
 *
 * @param {number} kayitSayisi - Kaydedilen film sayısı
 * @returns {number|undefined}
 */
export const sekmeRozetDegeriniHesapla = (kayitSayisi) => {
  if (!Number.isFinite(kayitSayisi) || kayitSayisi <= 0) {
    return undefined;
  }

  return Math.floor(kayitSayisi);
};
