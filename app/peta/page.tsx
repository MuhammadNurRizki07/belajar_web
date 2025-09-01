import Navbar from "@/components/navbar"

export default function PetaPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[40vh] bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 flex items-center justify-center h-full text-center text-white px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Peta Desa</h1>
            <p className="text-lg md:text-xl opacity-90 text-pretty">Lokasi dan wilayah Desa Ciawijapura</p>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 bg-blue-50 border-b">
              <h2 className="text-2xl font-bold text-blue-600 mb-2 text-balance">Desa Ciawijapura</h2>
              <p className="text-gray-700 text-pretty">Kecamatan Susukanlebak, Kabupaten Cirebon, Jawa Barat</p>
            </div>

            {/* Google Maps Embed */}
            <div className="aspect-video lg:aspect-[16/10]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15850.4!2d108.5!3d-6.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6f1e8c8c8c8c8c%3A0x8c8c8c8c8c8c8c8c!2sCiawijapura%2C%20Susukanlebak%2C%20Cirebon%20Regency%2C%20West%20Java!5e0!3m2!1sen!2sid!4v1234567892"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Peta Desa Ciawijapura"
              />
            </div>

            <div className="p-6 bg-gray-50">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <h3 className="font-semibold text-blue-600 mb-2">Luas Wilayah</h3>
                  <p className="text-2xl font-bold text-gray-800">2.155 Ha</p>
                </div>
                <div>
                  <h3 className="font-semibold text-blue-600 mb-2">Kecamatan</h3>
                  <p className="text-lg text-gray-800">Susukanlebak</p>
                </div>
                <div>
                  <h3 className="font-semibold text-blue-600 mb-2">Kabupaten</h3>
                  <p className="text-lg text-gray-800">Cirebon</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
