import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"
import Navbar from "@/components/navbar"

export default function VisiMisiPage() {
  const mottoItems = [
    { letter: "T", word: "Transparan" },
    { letter: "E", word: "Efektif" },
    { letter: "R", word: "Responsif" },
    { letter: "B", word: "Bersih" },
    { letter: "A", word: "Akuntabel" },
    { letter: "I", word: "Inovatif" },
    { letter: "K", word: "Kompetitif" },
  ]

  const misiItems = [
    "Meningkatkan kualitas pelayanan kepada masyarakat dengan menerapkan prinsip tata kelola pemerintahan yang baik",
    "Meningkatkan pembangunan infrastruktur desa yang berkualitas dan berkelanjutan",
    "Mengembangkan potensi ekonomi desa melalui pemberdayaan UMKM dan koperasi",
    "Meningkatkan kualitas sumber daya manusia melalui pendidikan dan pelatihan",
    "Mengembangkan sektor pariwisata berbasis kearifan lokal dan kelestarian lingkungan",
    "Meningkatkan kesehatan masyarakat melalui program kesehatan preventif dan promotif",
    "Melestarikan dan mengembangkan nilai-nilai budaya, adat istiadat dan kearifan lokal",
    "Meningkatkan keamanan dan ketertiban masyarakat melalui partisipasi aktif warga",
    "Mengembangkan sistem informasi dan komunikasi untuk transparansi pemerintahan",
    "Membangun kemitraan strategis dengan berbagai pihak untuk kemajuan desa",
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[40vh] bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 flex items-center justify-center h-full text-center text-white px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Visi, Misi & Motto</h1>
            <p className="text-lg md:text-xl opacity-90 text-pretty">Komitmen dan arah pembangunan Desa Ciawijapura</p>
          </div>
        </div>
      </section>

      {/* Motto Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4 text-balance">Motto Desa</h2>
            <div className="text-6xl md:text-8xl font-bold text-blue-600 mb-8">TERBAIK</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mottoItems.map((item, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    {item.letter}
                  </div>
                  <h3 className="text-xl font-semibold text-blue-600">{item.word}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Visi Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-8 text-balance">Visi</h2>
            <Card className="p-8 bg-blue-50 border-blue-200">
              <CardContent className="p-0">
                <p className="text-lg text-gray-700 leading-relaxed text-center text-pretty">
                  "Menjadikan Desa Ciawijapura lebih maju, berprestasi, berbudaya dan kreatif dalam rangka mewujudkan
                  masyarakat yang sejahtera, mandiri dan bermartabat berdasarkan nilai-nilai agama, adat istiadat dan
                  budaya lokal yang luhur."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Misi Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-8 text-balance">Misi</h2>
          </div>

          <div className="space-y-4">
            {misiItems.map((misi, index) => (
              <Card key={index} className="p-6 hover:shadow-md transition-all duration-300">
                <CardContent className="p-0">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <CheckCircle className="w-6 h-6 text-blue-600 mt-1" />
                    </div>
                    <p className="text-gray-700 leading-relaxed text-pretty">{misi}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
