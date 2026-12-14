// Aynı id'ye sahip filmleri listede tekilleştirir
export const filmleriTekillestir = (liste) => {
  if (!Array.isArray(liste)) {
    return [];
  }

  const gorulenler = new Set();
  const sonuc = [];

  for (const film of liste) {
    if (!film || !film.id) {
      continue;
    }

    const kimlik = String(film.id);
    if (!gorulenler.has(kimlik)) {
      gorulenler.add(kimlik);
      sonuc.push(film);
    }
  }

  return sonuc;
};

// Film id'si listede var mı kontrol eder
export const filmKayitliMi = (kaydedilenFilmler, filmId) => {
  if (!Array.isArray(kaydedilenFilmler) || !filmId) {
    return false;
  }

  return kaydedilenFilmler.some((film) => String(film?.id) === String(filmId));
};

// Film listede yoksa başa ekler
export const listeyeFilmEkle = (mevcutListe, yeniFilm) => {
  const liste = filmleriTekillestir(mevcutListe);

  if (!yeniFilm || !yeniFilm.id || filmKayitliMi(liste, yeniFilm.id)) {
    return { yeniListe: liste, eklendiMi: false };
  }

  return {
    yeniListe: [yeniFilm, ...liste],
    eklendiMi: true,
  };
};

// Verilen id'li filmi listeden çıkarır
export const listedenFilmCikar = (mevcutListe, filmId) => {
  const liste = filmleriTekillestir(mevcutListe);

  if (!filmId) {
    return { yeniListe: liste, cikarildiMi: false };
  }

  const yeniListe = liste.filter((film) => String(film?.id) !== String(filmId));

  return {
    yeniListe,
    cikarildiMi: yeniListe.length !== liste.length,
  };
};

// Sekme rozeti değeri: kayıt yoksa undefined döner (rozet gizlenir)
export const sekmeRozetDegeriniHesapla = (kayitSayisi) => {
  if (!Number.isFinite(kayitSayisi) || kayitSayisi <= 0) {
    return undefined;
  }

  return Math.floor(kayitSayisi);
};
