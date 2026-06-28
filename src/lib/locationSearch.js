// ─────────────────────────────────────────────
//  locationSearch.js
//  Global city/country autocomplete with Egypt priority
// ─────────────────────────────────────────────

// ── Egypt priority dataset ──────────────────
const EGYPT_PRIORITY = [
  { name: "Cairo",       nameAr: "القاهرة",       admin1: "Cairo",          lat: 30.0444, lon: 31.2357 },
  { name: "Giza",        nameAr: "الجيزة",        admin1: "Giza",           lat: 30.0131, lon: 31.2089 },
  { name: "Alexandria",  nameAr: "الإسكندرية",    admin1: "Alexandria",     lat: 31.2001, lon: 29.9187 },
  { name: "Dakahlia",    nameAr: "الدقهلية",      admin1: "Dakahlia",       lat: 31.0409, lon: 31.3785 },
  { name: "Gharbia",     nameAr: "الغربية",       admin1: "Gharbia",        lat: 30.8754, lon: 31.0335 },
  { name: "Monufia",     nameAr: "المنوفية",      admin1: "Monufia",        lat: 30.5972, lon: 30.9876 },
  { name: "Sharqia",     nameAr: "الشرقية",       admin1: "Sharqia",        lat: 30.7327, lon: 31.7195 },
  { name: "Qalyubia",    nameAr: "القليوبية",     admin1: "Qalyubia",       lat: 30.4280, lon: 31.2156 },
  { name: "Minya",       nameAr: "المنيا",        admin1: "Minya",          lat: 28.1099, lon: 30.7503 },
  { name: "Aswan",       nameAr: "أسوان",         admin1: "Aswan",          lat: 24.0889, lon: 32.8998 },
  { name: "Luxor",       nameAr: "الأقصر",        admin1: "Luxor",          lat: 25.6872, lon: 32.6396 },
  { name: "Suez",        nameAr: "السويس",        admin1: "Suez",           lat: 29.9668, lon: 32.5498 },
  { name: "Ismailia",    nameAr: "الإسماعيلية",   admin1: "Ismailia",       lat: 30.5965, lon: 32.2715 },
  { name: "Port Said",   nameAr: "بورسعيد",       admin1: "Port Said",      lat: 31.2653, lon: 32.3019 },
  { name: "Damietta",    nameAr: "دمياط",         admin1: "Damietta",       lat: 31.4165, lon: 31.8133 },
  { name: "Beheira",     nameAr: "البحيرة",       admin1: "Beheira",        lat: 30.8481, lon: 30.3436 },
  { name: "Kafr El Sheikh", nameAr: "كفر الشيخ",  admin1: "Kafr El Sheikh", lat: 31.1118, lon: 30.9398 },
  { name: "Fayoum",      nameAr: "الفيوم",        admin1: "Fayoum",         lat: 29.3084, lon: 30.8428 },
  { name: "Beni Suef",   nameAr: "بني سويف",      admin1: "Beni Suef",      lat: 29.0661, lon: 31.0994 },
  { name: "Assiut",      nameAr: "أسيوط",         admin1: "Assiut",         lat: 27.1809, lon: 31.1837 },
  { name: "Sohag",       nameAr: "سوهاج",         admin1: "Sohag",          lat: 26.5569, lon: 31.6948 },
  { name: "Qena",        nameAr: "قنا",           admin1: "Qena",           lat: 26.1551, lon: 32.7160 },
  { name: "Red Sea",     nameAr: "البحر الأحمر",  admin1: "Red Sea",        lat: 27.2579, lon: 33.8116 },
  { name: "New Valley",  nameAr: "الوادي الجديد", admin1: "New Valley",     lat: 25.4477, lon: 30.5464 },
  { name: "Matrouh",     nameAr: "مطروح",         admin1: "Matrouh",        lat: 31.3543, lon: 27.2373 },
  { name: "North Sinai", nameAr: "شمال سيناء",    admin1: "North Sinai",    lat: 31.1310, lon: 33.7980 },
  { name: "South Sinai", nameAr: "جنوب سيناء",    admin1: "South Sinai",    lat: 28.5503, lon: 33.9352 },
  { name: "Mansoura",    nameAr: "المنصورة",      admin1: "Dakahlia",       lat: 31.0364, lon: 31.3807 },
  { name: "Tanta",       nameAr: "طنطا",          admin1: "Gharbia",        lat: 30.7865, lon: 31.0004 },
  { name: "Zagazig",     nameAr: "الزقازيق",      admin1: "Sharqia",        lat: 30.5877, lon: 31.5020 },
  { name: "Hurghada",    nameAr: "الغردقة",       admin1: "Red Sea",        lat: 27.2579, lon: 33.8116 },
  { name: "Sharm El Sheikh", nameAr: "شرم الشيخ", admin1: "South Sinai",    lat: 27.9158, lon: 34.3300 },
  { name: "New Cairo",   nameAr: "القاهرة الجديدة", admin1: "Cairo",        lat: 30.0300, lon: 31.4700 },
  { name: "6th of October", nameAr: "السادس من أكتوبر", admin1: "Giza",    lat: 29.9361, lon: 30.9269 },
  { name: "Damanhur",    nameAr: "دمنهور",        admin1: "Beheira",        lat: 31.0341, lon: 30.4682 },
  { name: "Shibin El Kom", nameAr: "شبين الكوم",  admin1: "Monufia",        lat: 30.5527, lon: 30.9981 },
  { name: "Banha",       nameAr: "بنها",          admin1: "Qalyubia",       lat: 30.4596, lon: 31.1837 },
  { name: "Marsa Alam",  nameAr: "مرسى علم",      admin1: "Red Sea",        lat: 25.0676, lon: 34.8929 },
  { name: "Marsa Matruh", nameAr: "مرسى مطروح",   admin1: "Matrouh",        lat: 31.3543, lon: 27.2373 },
  { name: "El Arish",    nameAr: "العريش",        admin1: "North Sinai",    lat: 31.1310, lon: 33.7980 },
  { name: "Dahab",       nameAr: "دهب",           admin1: "South Sinai",    lat: 28.5091, lon: 34.5136 },
];

// ── Global cities dataset ───────────────────
// ~200 major world cities covering all continents
const GLOBAL_CITIES = [
  // Africa (non-Egypt)
  { name: "Algiers",        country: "Algeria",       lat: 36.7372, lon: 3.0865 },
  { name: "Tunis",          country: "Tunisia",       lat: 36.8190, lon: 10.1658 },
  { name: "Casablanca",     country: "Morocco",       lat: 33.5731, lon: -7.5898 },
  { name: "Rabat",          country: "Morocco",       lat: 34.0132, lon: -6.8326 },
  { name: "Marrakech",      country: "Morocco",       lat: 31.6295, lon: -7.9811 },
  { name: "Tripoli",        country: "Libya",         lat: 32.9020, lon: 13.1800 },
  { name: "Lagos",          country: "Nigeria",       lat: 6.5244,  lon: 3.3792 },
  { name: "Abuja",          country: "Nigeria",       lat: 9.0579,  lon: 7.4951 },
  { name: "Nairobi",        country: "Kenya",         lat: -1.2921, lon: 36.8219 },
  { name: "Addis Ababa",    country: "Ethiopia",      lat: 9.0320,  lon: 38.7468 },
  { name: "Accra",          country: "Ghana",         lat: 5.5600,  lon: -0.2057 },
  { name: "Dakar",          country: "Senegal",       lat: 14.7167, lon: -17.4677 },
  { name: "Johannesburg",   country: "South Africa",  lat: -26.2041, lon: 28.0473 },
  { name: "Cape Town",      country: "South Africa",  lat: -33.9249, lon: 18.4241 },
  { name: "Durban",         country: "South Africa",  lat: -29.8587, lon: 31.0218 },
  { name: "Pretoria",       country: "South Africa",  lat: -25.7479, lon: 28.2293 },
  { name: "Dar es Salaam",  country: "Tanzania",      lat: -6.7924,  lon: 39.2083 },
  { name: "Khartoum",       country: "Sudan",         lat: 15.5007,  lon: 32.5599 },
  { name: "Kampala",        country: "Uganda",        lat: 0.3476,   lon: 32.5825 },
  { name: "Kinshasa",       country: "DR Congo",      lat: -4.3317,  lon: 15.3139 },
  { name: "Luanda",         country: "Angola",        lat: -8.8368,  lon: 13.2343 },
  { name: "Antananarivo",   country: "Madagascar",    lat: -18.9137, lon: 47.5361 },
  { name: "Maputo",         country: "Mozambique",    lat: -25.9692, lon: 32.5732 },
  { name: "Lusaka",         country: "Zambia",        lat: -15.3875, lon: 28.3228 },
  { name: "Harare",         country: "Zimbabwe",      lat: -17.8252, lon: 31.0335 },

  // Europe
  { name: "London",         country: "United Kingdom", lat: 51.5074, lon: -0.1278 },
  { name: "Paris",          country: "France",        lat: 48.8566, lon: 2.3522 },
  { name: "Berlin",         country: "Germany",       lat: 52.5200, lon: 13.4050 },
  { name: "Madrid",         country: "Spain",         lat: 40.4168, lon: -3.7038 },
  { name: "Barcelona",      country: "Spain",         lat: 41.3851, lon: 2.1734 },
  { name: "Rome",           country: "Italy",         lat: 41.9028, lon: 12.4964 },
  { name: "Milan",          country: "Italy",         lat: 45.4654, lon: 9.1859 },
  { name: "Amsterdam",      country: "Netherlands",   lat: 52.3676, lon: 4.9041 },
  { name: "Brussels",       country: "Belgium",       lat: 50.8503, lon: 4.3517 },
  { name: "Vienna",         country: "Austria",       lat: 48.2082, lon: 16.3738 },
  { name: "Zurich",         country: "Switzerland",   lat: 47.3769, lon: 8.5417 },
  { name: "Geneva",         country: "Switzerland",   lat: 46.2044, lon: 6.1432 },
  { name: "Stockholm",      country: "Sweden",        lat: 59.3293, lon: 18.0686 },
  { name: "Oslo",           country: "Norway",        lat: 59.9139, lon: 10.7522 },
  { name: "Copenhagen",     country: "Denmark",       lat: 55.6761, lon: 12.5683 },
  { name: "Helsinki",       country: "Finland",       lat: 60.1699, lon: 24.9384 },
  { name: "Warsaw",         country: "Poland",        lat: 52.2297, lon: 21.0122 },
  { name: "Prague",         country: "Czech Republic", lat: 50.0755, lon: 14.4378 },
  { name: "Budapest",       country: "Hungary",       lat: 47.4979, lon: 19.0402 },
  { name: "Bucharest",      country: "Romania",       lat: 44.4268, lon: 26.1025 },
  { name: "Athens",         country: "Greece",        lat: 37.9838, lon: 23.7275 },
  { name: "Lisbon",         country: "Portugal",      lat: 38.7223, lon: -9.1393 },
  { name: "Dublin",         country: "Ireland",       lat: 53.3498, lon: -6.2603 },
  { name: "Edinburgh",      country: "United Kingdom", lat: 55.9533, lon: -3.1883 },
  { name: "Manchester",     country: "United Kingdom", lat: 53.4808, lon: -2.2426 },
  { name: "Monaco",         country: "Monaco",        lat: 43.7384, lon: 7.4246 },
  { name: "Luxembourg",     country: "Luxembourg",    lat: 49.6116, lon: 6.1319 },
  { name: "Reykjavik",      country: "Iceland",       lat: 64.1265, lon: -21.8174 },
  { name: "Sofia",          country: "Bulgaria",      lat: 42.6977, lon: 23.3219 },
  { name: "Belgrade",       country: "Serbia",        lat: 44.7866, lon: 20.4489 },
  { name: "Zagreb",         country: "Croatia",       lat: 45.8150, lon: 15.9819 },
  { name: "Sarajevo",       country: "Bosnia",        lat: 43.8476, lon: 18.3564 },
  { name: "Skopje",         country: "North Macedonia", lat: 41.9973, lon: 21.4280 },
  { name: "Tirana",         country: "Albania",       lat: 41.3317, lon: 19.8317 },
  { name: "Valletta",       country: "Malta",         lat: 35.8997, lon: 14.5147 },
  { name: "Nicosia",        country: "Cyprus",        lat: 35.1856, lon: 33.3823 },
  { name: "Riga",           country: "Latvia",        lat: 56.9460, lon: 24.1059 },
  { name: "Tallinn",        country: "Estonia",       lat: 59.4370, lon: 24.7536 },
  { name: "Vilnius",        country: "Lithuania",     lat: 54.6872, lon: 25.2797 },
  { name: "Minsk",          country: "Belarus",       lat: 53.9045, lon: 27.5615 },
  { name: "Kyiv",           country: "Ukraine",       lat: 50.4501, lon: 30.5234 },
  { name: "Moscow",         country: "Russia",        lat: 55.7558, lon: 37.6173 },
  { name: "Saint Petersburg", country: "Russia",      lat: 59.9343, lon: 30.3351 },

  // Middle East
  { name: "Istanbul",       country: "Turkey",        lat: 41.0082, lon: 28.9784 },
  { name: "Ankara",         country: "Turkey",        lat: 39.9334, lon: 32.8597 },
  { name: "Dubai",          country: "UAE",           lat: 25.2048, lon: 55.2708 },
  { name: "Abu Dhabi",      country: "UAE",           lat: 24.4539, lon: 54.3773 },
  { name: "Riyadh",         country: "Saudi Arabia",  lat: 24.7136, lon: 46.6753 },
  { name: "Jeddah",         country: "Saudi Arabia",  lat: 21.4858, lon: 39.1925 },
  { name: "Mecca",          country: "Saudi Arabia",  lat: 21.3891, lon: 39.8579 },
  { name: "Medina",         country: "Saudi Arabia",  lat: 24.5247, lon: 39.5692 },
  { name: "Kuwait City",    country: "Kuwait",        lat: 29.3759, lon: 47.9774 },
  { name: "Manama",         country: "Bahrain",       lat: 26.2154, lon: 50.5832 },
  { name: "Doha",           country: "Qatar",         lat: 25.2854, lon: 51.5310 },
  { name: "Muscat",         country: "Oman",          lat: 23.5880, lon: 58.3829 },
  { name: "Amman",          country: "Jordan",        lat: 31.9454, lon: 35.9284 },
  { name: "Beirut",         country: "Lebanon",       lat: 33.8886, lon: 35.4955 },
  { name: "Damascus",       country: "Syria",         lat: 33.5102, lon: 36.2913 },
  { name: "Baghdad",        country: "Iraq",          lat: 33.3152, lon: 44.3661 },
  { name: "Tehran",         country: "Iran",          lat: 35.6892, lon: 51.3890 },
  { name: "Jerusalem",      country: "Palestine/Israel", lat: 31.7683, lon: 35.2137 },
  { name: "Tel Aviv",       country: "Israel",        lat: 32.0853, lon: 34.7818 },
  { name: "Sanaa",          country: "Yemen",         lat: 15.3694, lon: 44.1910 },

  // Asia
  { name: "Beijing",        country: "China",         lat: 39.9042, lon: 116.4074 },
  { name: "Shanghai",       country: "China",         lat: 31.2304, lon: 121.4737 },
  { name: "Guangzhou",      country: "China",         lat: 23.1291, lon: 113.2644 },
  { name: "Shenzhen",       country: "China",         lat: 22.5431, lon: 114.0579 },
  { name: "Hong Kong",      country: "Hong Kong",     lat: 22.3193, lon: 114.1694 },
  { name: "Tokyo",          country: "Japan",         lat: 35.6762, lon: 139.6503 },
  { name: "Osaka",          country: "Japan",         lat: 34.6937, lon: 135.5023 },
  { name: "Seoul",          country: "South Korea",   lat: 37.5665, lon: 126.9780 },
  { name: "Bangkok",        country: "Thailand",      lat: 13.7563, lon: 100.5018 },
  { name: "Singapore",      country: "Singapore",     lat: 1.3521,  lon: 103.8198 },
  { name: "Kuala Lumpur",   country: "Malaysia",      lat: 3.1390,  lon: 101.6869 },
  { name: "Jakarta",        country: "Indonesia",     lat: -6.2088, lon: 106.8456 },
  { name: "Manila",         country: "Philippines",   lat: 14.5995, lon: 120.9842 },
  { name: "Taipei",         country: "Taiwan",        lat: 25.0330, lon: 121.5654 },
  { name: "Mumbai",         country: "India",         lat: 19.0760, lon: 72.8777 },
  { name: "Delhi",          country: "India",         lat: 28.7041, lon: 77.1025 },
  { name: "Bangalore",      country: "India",         lat: 12.9716, lon: 77.5946 },
  { name: "Chennai",        country: "India",         lat: 13.0827, lon: 80.2707 },
  { name: "Kolkata",        country: "India",         lat: 22.5726, lon: 88.3639 },
  { name: "Hyderabad",      country: "India",         lat: 17.3850, lon: 78.4867 },
  { name: "Islamabad",      country: "Pakistan",      lat: 33.6844, lon: 73.0479 },
  { name: "Karachi",        country: "Pakistan",      lat: 24.8607, lon: 67.0011 },
  { name: "Lahore",         country: "Pakistan",      lat: 31.5204, lon: 74.3587 },
  { name: "Dhaka",          country: "Bangladesh",    lat: 23.8103, lon: 90.4125 },
  { name: "Colombo",        country: "Sri Lanka",     lat: 6.9271,  lon: 79.8612 },
  { name: "Kathmandu",      country: "Nepal",         lat: 27.7172, lon: 85.3240 },
  { name: "Kabul",          country: "Afghanistan",   lat: 34.5553, lon: 69.2075 },
  { name: "Tashkent",       country: "Uzbekistan",    lat: 41.2995, lon: 69.2401 },
  { name: "Almaty",         country: "Kazakhstan",    lat: 43.2220, lon: 76.8512 },
  { name: "Baku",           country: "Azerbaijan",    lat: 40.4093, lon: 49.8671 },
  { name: "Tbilisi",        country: "Georgia",       lat: 41.6938, lon: 44.8015 },
  { name: "Yerevan",        country: "Armenia",       lat: 40.1872, lon: 44.5152 },
  { name: "Ulaanbaatar",    country: "Mongolia",      lat: 47.8864, lon: 106.9057 },
  { name: "Phnom Penh",     country: "Cambodia",      lat: 11.5564, lon: 104.9282 },
  { name: "Vientiane",      country: "Laos",          lat: 17.9757, lon: 102.6331 },
  { name: "Naypyidaw",      country: "Myanmar",       lat: 19.7633, lon: 96.0785 },
  { name: "Yangon",         country: "Myanmar",       lat: 16.8661, lon: 96.1951 },
  { name: "Hanoi",          country: "Vietnam",       lat: 21.0285, lon: 105.8542 },
  { name: "Ho Chi Minh City", country: "Vietnam",     lat: 10.8231, lon: 106.6297 },

  // Americas
  { name: "New York",       country: "United States", lat: 40.7128, lon: -74.0060 },
  { name: "Los Angeles",    country: "United States", lat: 34.0522, lon: -118.2437 },
  { name: "Chicago",        country: "United States", lat: 41.8781, lon: -87.6298 },
  { name: "Houston",        country: "United States", lat: 29.7604, lon: -95.3698 },
  { name: "Phoenix",        country: "United States", lat: 33.4484, lon: -112.0740 },
  { name: "Philadelphia",   country: "United States", lat: 39.9526, lon: -75.1652 },
  { name: "San Antonio",    country: "United States", lat: 29.4241, lon: -98.4936 },
  { name: "San Diego",      country: "United States", lat: 32.7157, lon: -117.1611 },
  { name: "Dallas",         country: "United States", lat: 32.7767, lon: -96.7970 },
  { name: "San Francisco",  country: "United States", lat: 37.7749, lon: -122.4194 },
  { name: "Seattle",        country: "United States", lat: 47.6062, lon: -122.3321 },
  { name: "Denver",         country: "United States", lat: 39.7392, lon: -104.9903 },
  { name: "Washington",     country: "United States", lat: 38.9072, lon: -77.0369 },
  { name: "Miami",          country: "United States", lat: 25.7617, lon: -80.1918 },
  { name: "Atlanta",        country: "United States", lat: 33.7490, lon: -84.3880 },
  { name: "Boston",         country: "United States", lat: 42.3601, lon: -71.0589 },
  { name: "Minneapolis",    country: "United States", lat: 44.9778, lon: -93.2650 },
  { name: "Toronto",        country: "Canada",        lat: 43.6532, lon: -79.3832 },
  { name: "Vancouver",      country: "Canada",        lat: 49.2827, lon: -123.1207 },
  { name: "Montreal",       country: "Canada",        lat: 45.5017, lon: -73.5673 },
  { name: "Calgary",        country: "Canada",        lat: 51.0447, lon: -114.0719 },
  { name: "Ottawa",         country: "Canada",        lat: 45.4215, lon: -75.6972 },
  { name: "Mexico City",    country: "Mexico",        lat: 19.4326, lon: -99.1332 },
  { name: "Guadalajara",    country: "Mexico",        lat: 20.6597, lon: -103.3496 },
  { name: "Monterrey",      country: "Mexico",        lat: 25.6866, lon: -100.3161 },
  { name: "São Paulo",      country: "Brazil",        lat: -23.5505, lon: -46.6333 },
  { name: "Rio de Janeiro", country: "Brazil",        lat: -22.9068, lon: -43.1729 },
  { name: "Brasilia",       country: "Brazil",        lat: -15.7942, lon: -47.8825 },
  { name: "Buenos Aires",   country: "Argentina",     lat: -34.6037, lon: -58.3816 },
  { name: "Santiago",       country: "Chile",         lat: -33.4489, lon: -70.6693 },
  { name: "Lima",           country: "Peru",          lat: -12.0464, lon: -77.0428 },
  { name: "Bogota",         country: "Colombia",      lat: 4.7110,   lon: -74.0721 },
  { name: "Caracas",        country: "Venezuela",     lat: 10.4806,  lon: -66.9036 },
  { name: "Quito",          country: "Ecuador",       lat: -0.1807,  lon: -78.4678 },
  { name: "La Paz",         country: "Bolivia",       lat: -16.5000, lon: -68.1193 },
  { name: "Asuncion",       country: "Paraguay",      lat: -25.2867, lon: -57.6470 },
  { name: "Montevideo",     country: "Uruguay",       lat: -34.9011, lon: -56.1645 },
  { name: "Havana",         country: "Cuba",          lat: 23.1136,  lon: -82.3666 },
  { name: "Panama City",    country: "Panama",        lat: 8.9936,   lon: -79.5197 },
  { name: "San José",       country: "Costa Rica",    lat: 9.9281,   lon: -84.0907 },
  { name: "Guatemala City", country: "Guatemala",     lat: 14.6349,  lon: -90.5069 },
  { name: "Tegucigalpa",    country: "Honduras",      lat: 14.0818,  lon: -87.2068 },
  { name: "Managua",        country: "Nicaragua",     lat: 12.1364,  lon: -86.2514 },
  { name: "San Salvador",   country: "El Salvador",   lat: 13.6929,  lon: -89.2182 },
  { name: "Kingston",       country: "Jamaica",       lat: 17.9714,  lon: -76.7932 },
  { name: "Port-au-Prince", country: "Haiti",         lat: 18.5944,  lon: -72.3074 },
  { name: "Santo Domingo",  country: "Dominican Republic", lat: 18.4861, lon: -69.9312 },

  // Oceania
  { name: "Sydney",         country: "Australia",     lat: -33.8688, lon: 151.2093 },
  { name: "Melbourne",      country: "Australia",     lat: -37.8136, lon: 144.9631 },
  { name: "Brisbane",       country: "Australia",     lat: -27.4698, lon: 153.0251 },
  { name: "Perth",          country: "Australia",     lat: -31.9505, lon: 115.8605 },
  { name: "Adelaide",       country: "Australia",     lat: -34.9285, lon: 138.6007 },
  { name: "Auckland",       country: "New Zealand",   lat: -36.8509, lon: 174.7645 },
  { name: "Wellington",     country: "New Zealand",   lat: -41.2866, lon: 174.7756 },
  { name: "Suva",           country: "Fiji",          lat: -18.1248, lon: 178.4501 },

  // Central Asia / Other
  { name: "Ashgabat",       country: "Turkmenistan",  lat: 37.9601, lon: 58.3261 },
  { name: "Bishkek",        country: "Kyrgyzstan",    lat: 42.8746, lon: 74.5698 },
  { name: "Dushanbe",       country: "Tajikistan",    lat: 38.5598, lon: 68.7870 },
  { name: "Nur-Sultan",     country: "Kazakhstan",    lat: 51.1605, lon: 71.4704 },
  { name: "Colombo",        country: "Sri Lanka",     lat: 6.9271,  lon: 79.8612 },
  { name: "Malé",           country: "Maldives",      lat: 4.1755,  lon: 73.5093 },
  { name: "Thimphu",        country: "Bhutan",        lat: 27.4716, lon: 89.6386 },
  { name: "Dili",           country: "East Timor",    lat: -8.5569, lon: 125.5603 },
  { name: "Port Moresby",   country: "Papua New Guinea", lat: -9.4438, lon: 147.1803 },
  { name: "Honiara",        country: "Solomon Islands", lat: -9.4319, lon: 159.9550 },
  { name: "Nuku'alofa",     country: "Tonga",         lat: -21.1394, lon: -175.2046 },
  { name: "Apia",           country: "Samoa",         lat: -13.8507, lon: -171.7514 },

  // Extra notable cities
  { name: "Katowice",       country: "Poland",        lat: 50.2599, lon: 19.0216 },
  { name: "Krakow",         country: "Poland",        lat: 50.0647, lon: 19.9450 },
  { name: "Wroclaw",        country: "Poland",        lat: 51.1079, lon: 17.0385 },
  { name: "Lyon",           country: "France",        lat: 45.7640, lon: 4.8357 },
  { name: "Marseille",      country: "France",        lat: 43.2965, lon: 5.3698 },
  { name: "Nice",           country: "France",        lat: 43.7102, lon: 7.2620 },
  { name: "Bordeaux",       country: "France",        lat: 44.8378, lon: -0.5792 },
  { name: "Munich",         country: "Germany",       lat: 48.1351, lon: 11.5820 },
  { name: "Hamburg",        country: "Germany",       lat: 53.5753, lon: 10.0153 },
  { name: "Frankfurt",      country: "Germany",       lat: 50.1109, lon: 8.6821 },
  { name: "Cologne",        country: "Germany",       lat: 50.9333, lon: 6.9500 },
  { name: "Stuttgart",      country: "Germany",       lat: 48.7758, lon: 9.1829 },
  { name: "Naples",         country: "Italy",         lat: 40.8518, lon: 14.2681 },
  { name: "Turin",          country: "Italy",         lat: 45.0703, lon: 7.6869 },
  { name: "Florence",       country: "Italy",         lat: 43.7696, lon: 11.2558 },
  { name: "Venice",         country: "Italy",         lat: 45.4408, lon: 12.3155 },
  { name: "Valencia",       country: "Spain",         lat: 39.4699, lon: -0.3763 },
  { name: "Seville",        country: "Spain",         lat: 37.3891, lon: -5.9845 },
  { name: "Bilbao",         country: "Spain",         lat: 43.2630, lon: -2.9350 },
  { name: "Porto",          country: "Portugal",      lat: 41.1579, lon: -8.6291 },
  { name: "Birmingham",     country: "United Kingdom", lat: 52.4862, lon: -1.8904 },
  { name: "Leeds",          country: "United Kingdom", lat: 53.8008, lon: -1.5491 },
  { name: "Liverpool",      country: "United Kingdom", lat: 53.4084, lon: -2.9916 },
  { name: "Bristol",        country: "United Kingdom", lat: 51.4545, lon: -2.5879 },
  { name: "Glasgow",        country: "United Kingdom", lat: 55.8642, lon: -4.2518 },
  { name: "Las Vegas",      country: "United States", lat: 36.1699, lon: -115.1398 },
  { name: "Portland",       country: "United States", lat: 45.5051, lon: -122.6750 },
  { name: "San Jose",       country: "United States", lat: 37.3382, lon: -121.8863 },
  { name: "Austin",         country: "United States", lat: 30.2672, lon: -97.7431 },
  { name: "Nashville",      country: "United States", lat: 36.1627, lon: -86.7816 },
  { name: "Detroit",        country: "United States", lat: 42.3314, lon: -83.0458 },
  { name: "Memphis",        country: "United States", lat: 35.1495, lon: -90.0490 },
  { name: "Baltimore",      country: "United States", lat: 39.2904, lon: -76.6122 },
  { name: "Louisville",     country: "United States", lat: 38.2527, lon: -85.7585 },
  { name: "Oklahoma City",  country: "United States", lat: 35.4676, lon: -97.5164 },
  { name: "Quebec City",    country: "Canada",        lat: 46.8139, lon: -71.2080 },
  { name: "Edmonton",       country: "Canada",        lat: 53.5461, lon: -113.4938 },
  { name: "Winnipeg",       country: "Canada",        lat: 49.8951, lon: -97.1384 },
  { name: "Halifax",        country: "Canada",        lat: 44.6488, lon: -63.5752 },
  { name: "Novosibirsk",    country: "Russia",        lat: 54.9885, lon: 82.9207 },
  { name: "Yekaterinburg",  country: "Russia",        lat: 56.8389, lon: 60.6057 },
  { name: "Chelyabinsk",    country: "Russia",        lat: 55.1644, lon: 61.4368 },
  { name: "Vladivostok",    country: "Russia",        lat: 43.1332, lon: 131.9113 },
  { name: "Chengdu",        country: "China",         lat: 30.5728, lon: 104.0668 },
  { name: "Xi'an",          country: "China",         lat: 34.3416, lon: 108.9398 },
  { name: "Wuhan",          country: "China",         lat: 30.5928, lon: 114.3055 },
  { name: "Nanjing",        country: "China",         lat: 32.0603, lon: 118.7969 },
  { name: "Tianjin",        country: "China",         lat: 39.3434, lon: 117.3616 },
  { name: "Chongqing",      country: "China",         lat: 29.5630, lon: 106.5516 },
  { name: "Hangzhou",       country: "China",         lat: 30.2741, lon: 120.1551 },
  { name: "Macau",          country: "Macau",         lat: 22.1987, lon: 113.5439 },
  { name: "Kyoto",          country: "Japan",         lat: 35.0116, lon: 135.7681 },
  { name: "Yokohama",       country: "Japan",         lat: 35.4437, lon: 139.6380 },
  { name: "Nagoya",         country: "Japan",         lat: 35.1815, lon: 136.9066 },
  { name: "Sapporo",        country: "Japan",         lat: 43.0618, lon: 141.3545 },
  { name: "Fukuoka",        country: "Japan",         lat: 33.5902, lon: 130.4017 },
  { name: "Busan",          country: "South Korea",   lat: 35.1796, lon: 129.0756 },
  { name: "Incheon",        country: "South Korea",   lat: 37.4563, lon: 126.7052 },
  { name: "Bandung",        country: "Indonesia",     lat: -6.9175, lon: 107.6191 },
  { name: "Surabaya",       country: "Indonesia",     lat: -7.2575, lon: 112.7521 },
  { name: "Medan",          country: "Indonesia",     lat: 3.5952,  lon: 98.6722 },
  { name: "Cebu",           country: "Philippines",   lat: 10.3157, lon: 123.8854 },
  { name: "Davao",          country: "Philippines",   lat: 7.0731,  lon: 125.6128 },
  { name: "Penang",         country: "Malaysia",      lat: 5.4141,  lon: 100.3288 },
  { name: "Johor Bahru",    country: "Malaysia",      lat: 1.4927,  lon: 103.7414 },
  { name: "Phuket",         country: "Thailand",      lat: 7.8804,  lon: 98.3923 },
  { name: "Chiang Mai",     country: "Thailand",      lat: 18.7883, lon: 98.9853 },
  { name: "Kathmandu",      country: "Nepal",         lat: 27.7172, lon: 85.3240 },
  { name: "Colombo",        country: "Sri Lanka",     lat: 6.9271,  lon: 79.8612 },
  { name: "Pune",           country: "India",         lat: 18.5204, lon: 73.8567 },
  { name: "Ahmedabad",      country: "India",         lat: 23.0225, lon: 72.5714 },
  { name: "Surat",          country: "India",         lat: 21.1702, lon: 72.8311 },
  { name: "Jaipur",         country: "India",         lat: 26.9124, lon: 75.7873 },
  { name: "Lucknow",        country: "India",         lat: 26.8467, lon: 80.9462 },
  { name: "Kanpur",         country: "India",         lat: 26.4499, lon: 80.3319 },
  { name: "Nagpur",         country: "India",         lat: 21.1458, lon: 79.0882 },
  { name: "Bhopal",         country: "India",         lat: 23.2599, lon: 77.4126 },
  { name: "Haifa",          country: "Israel",        lat: 32.7940, lon: 34.9896 },
  { name: "Aleppo",         country: "Syria",         lat: 36.2021, lon: 37.1343 },
  { name: "Mosul",          country: "Iraq",          lat: 36.3350, lon: 43.1189 },
  { name: "Basra",          country: "Iraq",          lat: 30.5085, lon: 47.7804 },
  { name: "Isfahan",        country: "Iran",          lat: 32.6546, lon: 51.6680 },
  { name: "Mashhad",        country: "Iran",          lat: 36.2605, lon: 59.6168 },
  { name: "Izmir",          country: "Turkey",        lat: 38.4192, lon: 27.1287 },
  { name: "Bursa",          country: "Turkey",        lat: 40.1885, lon: 29.0610 },
  { name: "Antalya",        country: "Turkey",        lat: 36.8841, lon: 30.7056 },
  { name: "Accra",          country: "Ghana",         lat: 5.5600,  lon: -0.2057 },
  { name: "Kumasi",         country: "Ghana",         lat: 6.6884,  lon: -1.6244 },
  { name: "Abidjan",        country: "Ivory Coast",   lat: 5.3600,  lon: -4.0083 },
  { name: "Douala",         country: "Cameroon",      lat: 4.0511,  lon: 9.7679 },
  { name: "Yaoundé",        country: "Cameroon",      lat: 3.8480,  lon: 11.5021 },
  { name: "Addis Ababa",    country: "Ethiopia",      lat: 9.0320,  lon: 38.7468 },
  { name: "Mogadishu",      country: "Somalia",       lat: 2.0469,  lon: 45.3182 },
  { name: "Djibouti",       country: "Djibouti",      lat: 11.5721, lon: 43.1456 },
  { name: "Asmara",         country: "Eritrea",       lat: 15.3229, lon: 38.9251 },
  { name: "Kigali",         country: "Rwanda",        lat: -1.9441, lon: 30.0619 },
  { name: "Bujumbura",      country: "Burundi",       lat: -3.3822, lon: 29.3644 },
  { name: "Lilongwe",       country: "Malawi",        lat: -13.9626, lon: 33.7741 },
  { name: "Lusaka",         country: "Zambia",        lat: -15.3875, lon: 28.3228 },
  { name: "Gaborone",       country: "Botswana",      lat: -24.6541, lon: 25.9087 },
  { name: "Windhoek",       country: "Namibia",       lat: -22.5609, lon: 17.0658 },
  { name: "Maseru",         country: "Lesotho",       lat: -29.3142, lon: 27.4833 },
  { name: "Mbabane",        country: "Eswatini",      lat: -26.3054, lon: 31.1367 },
  { name: "Moroni",         country: "Comoros",       lat: -11.7022, lon: 43.2551 },
  { name: "Port Louis",     country: "Mauritius",     lat: -20.1609, lon: 57.4977 },
  { name: "Victoria",       country: "Seychelles",    lat: -4.6191, lon: 55.4513 },
];

// ── Normalize helpers ─────────────────────────
function normalizeArabic(s) {
  return s
    .replace(/[\u064B-\u0652\u0670]/g, '')
    .replace(/[إأآا]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه');
}
function norm(s) {
  return normalizeArabic(s.trim().toLowerCase());
}

// ── Scoring: returns 0 (no match) or score > 0 ─
// Higher score = better match
function scoreMatch(text, query) {
  const t = norm(text);
  const q = norm(query);
  if (!q || !t) return 0;

  // Exact full match
  if (t === q) return 100;
  // Starts-with prefix (full string)
  if (t.startsWith(q)) return 90;
  // Word boundary prefix match
  const words = t.split(/[\s\-']+/);
  if (words.some(w => w.startsWith(q))) return 75;
  // Contains
  if (t.includes(q)) return 50;
  // Fuzzy: all chars of query appear in order in text
  let qi = 0;
  for (let i = 0; i < t.length && qi < q.length; i++) {
    if (t[i] === q[qi]) qi++;
  }
  if (qi === q.length) return 20;
  return 0;
}

// ── Main search function ───────────────────────
export function searchLocations(query, limit = 10) {
  const q = query.trim();
  if (q.length < 2) return [];

  const results = [];

  // 1. Egypt locations (with priority boost)
  for (const loc of EGYPT_PRIORITY) {
    const scoreEn = scoreMatch(loc.name, q);
    const scoreAr = scoreMatch(loc.nameAr, q);
    const best = Math.max(scoreEn, scoreAr);
    if (best > 0) {
      results.push({
        id: `eg-${loc.name}`,
        name: loc.name,
        nameAr: loc.nameAr,
        country: 'Egypt',
        admin1: loc.admin1,
        lat: loc.lat,
        lon: loc.lon,
        label: `${loc.name} / ${loc.nameAr}, Egypt`,
        displayLabel: `${loc.name}, Egypt`,
        isEgypt: true,
        score: best + 200, // Egypt priority boost
      });
    }
  }

  // 2. Global cities
  for (const city of GLOBAL_CITIES) {
    const scoreEn = scoreMatch(city.name, q);
    if (scoreEn > 0) {
      results.push({
        id: `gl-${city.name}-${city.country}`,
        name: city.name,
        nameAr: null,
        country: city.country,
        admin1: null,
        lat: city.lat,
        lon: city.lon,
        label: `${city.name}, ${city.country}`,
        displayLabel: `${city.name}, ${city.country}`,
        isEgypt: false,
        score: scoreEn,
      });
    }
  }

  // 3. Sort: by score desc, then alphabetically
  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.name.localeCompare(b.name);
  });

  // 4. Deduplicate by name+country
  const seen = new Set();
  const deduped = [];
  for (const r of results) {
    const key = `${r.name.toLowerCase()}-${r.country.toLowerCase()}`;
    if (!seen.has(key)) { seen.add(key); deduped.push(r); }
  }

  return deduped.slice(0, limit);
}

// ── Ghost completion (English prefix only) ─────
export function completionSuffix(query, suggestion) {
  const q = query.trim();
  if (!q) return '';
  const lower = suggestion.name.toLowerCase();
  if (lower.startsWith(q.toLowerCase()) && suggestion.name.length > q.length) {
    return suggestion.name.slice(q.length);
  }
  return '';
}

// ── Backwards-compat alias ─────────────────────
export function searchEgyptLocations(query, limit = 8) {
  return searchLocations(query, limit);
}
