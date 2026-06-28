// Egyptian governorates + major cities
export const EGYPT_LOCATIONS = [
  // Governorates
  { id: 1,  name: "Cairo",          nameAr: "القاهرة",      admin1: "Cairo",          kind: "governorate", lat: 30.0444, lon: 31.2357 },
  { id: 2,  name: "Giza",           nameAr: "الجيزة",       admin1: "Giza",           kind: "governorate", lat: 30.0131, lon: 31.2089 },
  { id: 3,  name: "Alexandria",     nameAr: "الإسكندرية",   admin1: "Alexandria",     kind: "governorate", lat: 31.2001, lon: 29.9187 },
  { id: 4,  name: "Dakahlia",       nameAr: "الدقهلية",     admin1: "Dakahlia",       kind: "governorate", lat: 31.0409, lon: 31.3785 },
  { id: 5,  name: "Gharbia",        nameAr: "الغربية",      admin1: "Gharbia",        kind: "governorate", lat: 30.8754, lon: 31.0335 },
  { id: 6,  name: "Monufia",        nameAr: "المنوفية",     admin1: "Monufia",        kind: "governorate", lat: 30.5972, lon: 30.9876 },
  { id: 7,  name: "Sharqia",        nameAr: "الشرقية",      admin1: "Sharqia",        kind: "governorate", lat: 30.7327, lon: 31.7195 },
  { id: 8,  name: "Qalyubia",       nameAr: "القليوبية",    admin1: "Qalyubia",       kind: "governorate", lat: 30.4280, lon: 31.2156 },
  { id: 9,  name: "Minya",          nameAr: "المنيا",       admin1: "Minya",          kind: "governorate", lat: 28.1099, lon: 30.7503 },
  { id: 10, name: "Aswan",          nameAr: "أسوان",        admin1: "Aswan",          kind: "governorate", lat: 24.0889, lon: 32.8998 },
  { id: 11, name: "Luxor",          nameAr: "الأقصر",       admin1: "Luxor",          kind: "governorate", lat: 25.6872, lon: 32.6396 },
  { id: 12, name: "Suez",           nameAr: "السويس",       admin1: "Suez",           kind: "governorate", lat: 29.9668, lon: 32.5498 },
  { id: 13, name: "Ismailia",       nameAr: "الإسماعيلية",  admin1: "Ismailia",       kind: "governorate", lat: 30.5965, lon: 32.2715 },
  { id: 14, name: "Port Said",      nameAr: "بورسعيد",      admin1: "Port Said",      kind: "governorate", lat: 31.2653, lon: 32.3019 },
  { id: 15, name: "Damietta",       nameAr: "دمياط",        admin1: "Damietta",       kind: "governorate", lat: 31.4165, lon: 31.8133 },
  { id: 16, name: "Beheira",        nameAr: "البحيرة",      admin1: "Beheira",        kind: "governorate", lat: 30.8481, lon: 30.3436 },
  { id: 17, name: "Kafr El Sheikh", nameAr: "كفر الشيخ",    admin1: "Kafr El Sheikh", kind: "governorate", lat: 31.1118, lon: 30.9398 },
  { id: 18, name: "Fayoum",         nameAr: "الفيوم",       admin1: "Fayoum",         kind: "governorate", lat: 29.3084, lon: 30.8428 },
  { id: 19, name: "Beni Suef",      nameAr: "بني سويف",     admin1: "Beni Suef",      kind: "governorate", lat: 29.0661, lon: 31.0994 },
  { id: 20, name: "Assiut",         nameAr: "أسيوط",        admin1: "Assiut",         kind: "governorate", lat: 27.1809, lon: 31.1837 },
  { id: 21, name: "Sohag",          nameAr: "سوهاج",        admin1: "Sohag",          kind: "governorate", lat: 26.5569, lon: 31.6948 },
  { id: 22, name: "Qena",           nameAr: "قنا",          admin1: "Qena",           kind: "governorate", lat: 26.1551, lon: 32.7160 },
  { id: 23, name: "Red Sea",        nameAr: "البحر الأحمر", admin1: "Red Sea",        kind: "governorate", lat: 27.2579, lon: 33.8116 },
  { id: 24, name: "New Valley",     nameAr: "الوادي الجديد",admin1: "New Valley",     kind: "governorate", lat: 25.4477, lon: 30.5464 },
  { id: 25, name: "Matrouh",        nameAr: "مطروح",        admin1: "Matrouh",        kind: "governorate", lat: 31.3543, lon: 27.2373 },
  { id: 26, name: "North Sinai",    nameAr: "شمال سيناء",   admin1: "North Sinai",    kind: "governorate", lat: 31.1310, lon: 33.7980 },
  { id: 27, name: "South Sinai",    nameAr: "جنوب سيناء",   admin1: "South Sinai",    kind: "governorate", lat: 28.5503, lon: 33.9352 },
  // Major cities
  { id: 100, name: "Mansoura",        nameAr: "المنصورة",        admin1: "Dakahlia",      kind: "city", lat: 31.0364, lon: 31.3807 },
  { id: 101, name: "Tanta",           nameAr: "طنطا",            admin1: "Gharbia",       kind: "city", lat: 30.7865, lon: 31.0004 },
  { id: 102, name: "Shibin El Kom",   nameAr: "شبين الكوم",      admin1: "Monufia",       kind: "city", lat: 30.5527, lon: 30.9981 },
  { id: 103, name: "Zagazig",         nameAr: "الزقازيق",        admin1: "Sharqia",       kind: "city", lat: 30.5877, lon: 31.5020 },
  { id: 104, name: "Banha",           nameAr: "بنها",            admin1: "Qalyubia",      kind: "city", lat: 30.4596, lon: 31.1837 },
  { id: 105, name: "Hurghada",        nameAr: "الغردقة",         admin1: "Red Sea",       kind: "city", lat: 27.2579, lon: 33.8116 },
  { id: 106, name: "Sharm El Sheikh", nameAr: "شرم الشيخ",       admin1: "South Sinai",   kind: "city", lat: 27.9158, lon: 34.3300 },
  { id: 107, name: "Dahab",           nameAr: "دهب",             admin1: "South Sinai",   kind: "city", lat: 28.5091, lon: 34.5136 },
  { id: 108, name: "Marsa Alam",      nameAr: "مرسى علم",        admin1: "Red Sea",       kind: "city", lat: 25.0676, lon: 34.8929 },
  { id: 109, name: "Marsa Matruh",    nameAr: "مرسى مطروح",      admin1: "Matrouh",       kind: "city", lat: 31.3543, lon: 27.2373 },
  { id: 110, name: "El Arish",        nameAr: "العريش",          admin1: "North Sinai",   kind: "city", lat: 31.1310, lon: 33.7980 },
  { id: 111, name: "6th of October",  nameAr: "السادس من أكتوبر",admin1: "Giza",          kind: "city", lat: 29.9361, lon: 30.9269 },
  { id: 112, name: "New Cairo",       nameAr: "القاهرة الجديدة", admin1: "Cairo",         kind: "city", lat: 30.0300, lon: 31.4700 },
  { id: 113, name: "Damanhur",        nameAr: "دمنهور",          admin1: "Beheira",       kind: "city", lat: 31.0341, lon: 30.4682 },
];

function normalizeArabic(s) {
  return s
    .replace(/[\u064B-\u0652\u0670]/g, "")
    .replace(/[إأآا]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه");
}

function normalize(s) {
  return normalizeArabic(s.trim().toLowerCase());
}

function prefixMatches(haystack, needle) {
  const h = normalize(haystack);
  const n = normalize(needle);
  if (!n) return false;
  if (h.startsWith(n)) return true;
  return h.split(/[\s\-']+/).some((w) => w.startsWith(n));
}

export function searchEgyptLocations(query, limit = 8) {
  const q = query.trim();
  if (q.length < 2) return [];
  const matches = EGYPT_LOCATIONS.filter(
    (loc) => prefixMatches(loc.name, q) || prefixMatches(loc.nameAr, q)
  );
  const nq = normalize(q);
  matches.sort((a, b) => {
    const aFull = Number(normalize(a.name).startsWith(nq)) + Number(normalize(a.nameAr).startsWith(nq));
    const bFull = Number(normalize(b.name).startsWith(nq)) + Number(normalize(b.nameAr).startsWith(nq));
    if (bFull !== aFull) return bFull - aFull;
    if (a.kind !== b.kind) return a.kind === "governorate" ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
  return matches.slice(0, limit).map((loc) => ({
    id: loc.id,
    name: loc.name,
    nameAr: loc.nameAr,
    admin1: loc.admin1,
    country: "Egypt",
    lat: loc.lat,
    lon: loc.lon,
    label: `${loc.name} / ${loc.nameAr}, ${loc.admin1}, Egypt`,
  }));
}

export function completionSuffix(query, suggestion) {
  const q = query.trim();
  if (!q) return "";
  const lower = suggestion.name.toLowerCase();
  if (lower.startsWith(q.toLowerCase()) && suggestion.name.length > q.length) {
    return suggestion.name.slice(q.length);
  }
  return "";
}
