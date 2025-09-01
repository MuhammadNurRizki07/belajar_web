import Image from "next/image"
import Navbar from "@/components/navbar"

export default function SejarahPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[40vh] bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 flex items-center justify-center h-full text-center text-white px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Sejarah Desa Ciawijapura</h1>
            <p className="text-lg md:text-xl opacity-90 text-pretty">
              Menelusuri jejak sejarah dan warisan budaya yang tersembunyi
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <div className="mb-12">
              <p className="text-lg text-gray-700 leading-relaxed mb-6 text-pretty">
                Desa Ciawijapura terletak di pinggir ruas jalur Sindanglaut-Ciawigajah, Kecamatan Susukanlebak,
                Kabupaten Cirebon. Desa ini menyimpan pesona sejarah masa lalu yang masih tersembunyi dan menjadi
                keunikan tersendiri bagi wilayah ini.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="text-3xl font-bold text-blue-600 mb-6 text-balance">Prasasti Bersejarah</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-8">
                <div>
                  <p className="text-gray-700 leading-relaxed mb-4 text-pretty">
                    Keistimewaan Desa Ciawijapura terletak pada keberadaan situs prasasti bertuliskan huruf Hanzi (huruf
                    Bahasa Mandarin) yang tercetak di tiga batu besar. Prasasti ini terletak di bukit kecil arah selatan
                    desa dan menjadi saksi bisu perjalanan sejarah yang panjang.
                  </p>
                  <p className="text-gray-700 leading-relaxed text-pretty">
                    Adanya prasasti ini menjadi keunikan tersendiri bagi Ciawijapura. Bila ditelaah dari segi geografis,
                    desa ini bukan terletak di jalur utama perdagangan masa silam, sehingga keberadaan prasasti
                    berbahasa Mandarin ini menarik untuk diteliti lebih dalam dan berpotensi menjadi salah satu
                    destinasi wisata sejarah di Kabupaten Cirebon.
                  </p>
                </div>
                <div className="relative h-64 lg:h-80 rounded-lg overflow-hidden shadow-lg">
                  <Image
                    src="/ancient-stone-inscription.png"
                    alt="Prasasti bersejarah dengan tulisan Hanzi"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="text-3xl font-bold text-blue-600 mb-6 text-balance">Potensi Wisata Sejarah</h2>
              <div className="bg-blue-50 p-8 rounded-lg">
                <p className="text-gray-700 leading-relaxed text-pretty">
                  Keberadaan prasasti bersejarah ini menjadikan Desa Ciawijapura memiliki potensi besar sebagai
                  destinasi wisata sejarah dan budaya. Dengan pengembangan yang tepat, situs prasasti Ciawijapura dapat
                  menjadi salah satu aset wisata sejarah yang berharga bagi Kabupaten Cirebon, sekaligus melestarikan
                  warisan budaya untuk generasi mendatang.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
