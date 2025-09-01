// Static data storage for Desa Ciawijapura
export interface NewsItem {
  id: string
  title: string
  content: string
  image: string
  date: string
  excerpt: string
}

export interface UMKMItem {
  id: string
  name: string
  description: string
  price: string
  image: string
  whatsapp: string
  facebook?: string
  instagram?: string
  tiktok?: string
}

export interface TourismItem {
  id: string
  name: string
  description: string
  image: string
  location: string
  mapUrl: string
}

// Default news data
const defaultNewsData: NewsItem[] = [
  {
    id: "1",
    title: "Pembangunan Infrastruktur Jalan Desa Tahap 2",
    content:
      "Desa Ciawijapura melanjutkan pembangunan infrastruktur jalan desa tahap 2 yang diharapkan dapat meningkatkan aksesibilitas dan mobilitas warga. Proyek ini merupakan bagian dari program pembangunan berkelanjutan yang telah direncanakan sejak awal tahun.",
    image: "/village-road-construction.png",
    date: "2024-12-15",
    excerpt: "Pembangunan infrastruktur jalan desa tahap 2 untuk meningkatkan aksesibilitas warga.",
  },
  {
    id: "2",
    title: "Festival Budaya Desa Ciawijapura 2024",
    content:
      "Festival budaya tahunan Desa Ciawijapura akan diselenggarakan pada bulan Januari 2025. Acara ini menampilkan berbagai pertunjukan seni tradisional, pameran UMKM lokal, dan kuliner khas daerah. Seluruh warga diundang untuk berpartisipasi dalam acara yang meriah ini.",
    image: "/traditional-cultural-festival.png",
    date: "2024-12-10",
    excerpt: "Festival budaya tahunan dengan pertunjukan seni tradisional dan pameran UMKM.",
  },
  {
    id: "3",
    title: "Program Pelatihan UMKM Digital",
    content:
      "Pemerintah desa mengadakan program pelatihan UMKM digital untuk meningkatkan kemampuan pelaku usaha lokal dalam memasarkan produk secara online. Pelatihan ini mencakup penggunaan media sosial, e-commerce, dan strategi pemasaran digital.",
    image: "/digital-marketing-training.png",
    date: "2024-12-05",
    excerpt: "Pelatihan UMKM digital untuk meningkatkan kemampuan pemasaran online.",
  },
]

// Default UMKM data
const defaultUMKMData: UMKMItem[] = [
  {
    id: "1",
    name: "Keripik Singkong Bu Sari",
    description:
      "Keripik singkong renyah dengan berbagai varian rasa. Dibuat dari singkong pilihan dengan resep turun temurun yang telah terbukti kelezatannya.",
    price: "Rp 15.000 - Rp 25.000",
    image: "/cassava-chips-snack.png",
    whatsapp: "081234567890",
    facebook: "keripiksingkongbusari",
    instagram: "@keripik_singkong_busari",
  },
  {
    id: "2",
    name: "Batik Tulis Ciawijapura",
    description:
      "Batik tulis khas Ciawijapura dengan motif tradisional yang unik. Setiap kain dibuat dengan teknik tulis tangan oleh pengrajin berpengalaman.",
    price: "Rp 150.000 - Rp 500.000",
    image: "/traditional-batik-fabric.png",
    whatsapp: "081234567891",
    instagram: "@batik_ciawijapura",
    tiktok: "@batik_ciawijapura",
  },
  {
    id: "3",
    name: "Madu Hutan Alami",
    description:
      "Madu murni dari hutan sekitar Desa Ciawijapura. Dipanen langsung dari sarang lebah liar dengan kualitas terjamin dan rasa yang autentik.",
    price: "Rp 75.000 - Rp 120.000",
    image: "/natural-forest-honey.png",
    whatsapp: "081234567892",
    facebook: "maduhutanciawijapura",
  },
]

export const tourismData: TourismItem[] = [
  {
    id: "1",
    name: "Gunung Singkil",
    description:
      "Gunung Singkil menawarkan pemandangan alam yang menakjubkan dengan udara sejuk dan jalur pendakian yang menantang. Cocok untuk wisatawan yang menyukai petualangan alam dan fotografi landscape.",
    image: "/mountain-singkil.png",
    location: "Desa Ciawijapura, Kecamatan Ciawigebang",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.0!2d108.0!3d-6.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNDgnMDAuMCJTIDEwOMKwMDAnMDAuMCJF!5e0!3m2!1sen!2sid!4v1234567890",
  },
  {
    id: "2",
    name: "Saung Tani",
    description:
      "Saung Tani adalah tempat wisata edukasi pertanian yang memperkenalkan pengunjung pada kehidupan petani tradisional. Pengunjung dapat belajar tentang teknik bercocok tanam dan menikmati suasana pedesaan yang asri.",
    image: "/saung-tani.png",
    location: "Desa Ciawijapura, Kecamatan Ciawigebang",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.0!2d108.0!3d-6.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNDgnMDAuMCJTIDEwOMKwMDAnMDAuMCJF!5e0!3m2!1sen!2sid!4v1234567890",
  },
]

function loadFromStorage<T>(key: string, defaultData: T[]): T[] {
  if (typeof window === "undefined") return defaultData
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : defaultData
  } catch {
    return defaultData
  }
}

function saveToStorage<T>(key: string, data: T[]): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (error) {
    console.error("Failed to save to localStorage:", error)
  }
}

export let newsData: NewsItem[] = loadFromStorage("newsData", defaultNewsData)
export let umkmData: UMKMItem[] = loadFromStorage("umkmData", defaultUMKMData)

export function addNews(news: Omit<NewsItem, "id">): void {
  const newNews: NewsItem = {
    ...news,
    id: Date.now().toString(),
  }
  newsData.unshift(newNews)
  saveToStorage("newsData", newsData)
}

export function updateNews(id: string, updatedNews: Omit<NewsItem, "id">): void {
  const index = newsData.findIndex((news) => news.id === id)
  if (index !== -1) {
    newsData[index] = { ...updatedNews, id }
    saveToStorage("newsData", newsData)
  }
}

export function deleteNews(id: string): void {
  newsData = newsData.filter((news) => news.id !== id)
  saveToStorage("newsData", newsData)
}

export function addUMKM(umkm: Omit<UMKMItem, "id">): void {
  const newUMKM: UMKMItem = {
    ...umkm,
    id: Date.now().toString(),
  }
  umkmData.unshift(newUMKM)
  saveToStorage("umkmData", umkmData)
}

export function updateUMKM(id: string, updatedUMKM: Omit<UMKMItem, "id">): void {
  const index = umkmData.findIndex((umkm) => umkm.id === id)
  if (index !== -1) {
    umkmData[index] = { ...updatedUMKM, id }
    saveToStorage("umkmData", umkmData)
  }
}

export function deleteUMKM(id: string): void {
  umkmData = umkmData.filter((umkm) => umkm.id !== id)
  saveToStorage("umkmData", umkmData)
}

export function refreshData(): void {
  newsData = loadFromStorage("newsData", defaultNewsData)
  umkmData = loadFromStorage("umkmData", defaultUMKMData)
}
