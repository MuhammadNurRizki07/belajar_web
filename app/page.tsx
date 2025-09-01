"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Users, Home, MapPin, Target, Eye, History, Mountain } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import Navbar from "@/components/navbar"
import { newsData, umkmData, tourismData, refreshData } from "@/lib/data"

export default function HomePage() {
  const [newsSlide, setNewsSlide] = useState(0)
  const [umkmSlide, setUmkmSlide] = useState(0)
  const [backgroundSlide, setBackgroundSlide] = useState(0)

  const backgroundImages = ["/village-landscape-1.png", "/village-landscape-2.png", "/village-landscape-3.png"]

  useEffect(() => {
    refreshData()

    const interval = setInterval(() => {
      setBackgroundSlide((prev) => (prev + 1) % backgroundImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const statistics = [
    { icon: Users, number: "4.416", label: "Penduduk", color: "text-blue-600" },
    { icon: Home, number: "1.462", label: "Kepala Keluarga", color: "text-blue-500" },
    { icon: MapPin, number: "2.155", label: "Luas Wilayah (Ha)", color: "text-blue-700" },
  ]

  const nextNewsSlide = () => {
    setNewsSlide((prev) => (prev + 1) % Math.ceil(newsData.length / 3))
  }

  const prevNewsSlide = () => {
    setNewsSlide((prev) => (prev - 1 + Math.ceil(newsData.length / 3)) % Math.ceil(newsData.length / 3))
  }

  const nextUmkmSlide = () => {
    setUmkmSlide((prev) => (prev + 1) % Math.ceil(umkmData.length / 3))
  }

  const prevUmkmSlide = () => {
    setUmkmSlide((prev) => (prev - 1 + Math.ceil(umkmData.length / 3)) % Math.ceil(umkmData.length / 3))
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          {backgroundImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === backgroundSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={image || "/placeholder.svg"}
                alt={`Background ${index + 1}`}
                fill
                className="object-cover"
                priority={index === 0}
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance animate-fade-in-up">
            Welcome To Desa Ciawijapura
          </h1>
          <p className="text-lg md:text-xl mb-8 opacity-90 text-pretty animate-fade-in-up animation-delay-200">
            Desa yang kaya akan sejarah, budaya, dan potensi wisata di Kecamatan Susukanlebak, Kabupaten Cirebon
          </p>
          <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up animation-delay-400">
            <Button
              size="lg"
              className="bg-white text-gray-800 hover:bg-gray-100 transform hover:scale-105 transition-all duration-300"
              onClick={() => document.getElementById("berita")?.scrollIntoView({ behavior: "smooth" })}
            >
              Lihat Berita
            </Button>
            <Link href="/umkm">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-gray-800 bg-transparent transform hover:scale-105 transition-all duration-300"
              >
                Lihat UMKM
              </Button>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
          {backgroundImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setBackgroundSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === backgroundSlide ? "bg-white" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 text-balance">Data Desa Ciawijapura</h2>
            <p className="text-gray-600 text-lg text-pretty">
              Informasi terkini tentang kondisi demografis dan geografis desa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {statistics.map((stat, index) => (
              <Card
                key={index}
                className="text-center p-8 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border-gray-200 hover:border-blue-300"
              >
                <CardContent className="p-0">
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-6 transform hover:rotate-12 transition-transform duration-300`}
                  >
                    <stat.icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                  <div className={`text-4xl md:text-5xl font-bold mb-2 ${stat.color} animate-pulse`}>{stat.number}</div>
                  <p className="text-gray-600 text-lg font-medium">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="berita" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div className="animate-fade-in-left">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 text-balance">Berita Terkini</h2>
              <p className="text-gray-600 text-lg text-pretty">
                Informasi dan perkembangan terbaru dari Desa Ciawijapura
              </p>
            </div>
            <Link href="/berita">
              <Button
                variant="outline"
                className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white bg-transparent transform hover:scale-105 transition-all duration-300"
              >
                Lihat Semua
              </Button>
            </Link>
          </div>

          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${newsSlide * 100}%)` }}
              >
                {Array.from({ length: Math.ceil(newsData.length / 3) }).map((_, slideIndex) => (
                  <div key={slideIndex} className="w-full flex-shrink-0">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {newsData.slice(slideIndex * 3, (slideIndex + 1) * 3).map((news) => (
                        <Card
                          key={news.id}
                          className="overflow-hidden hover:shadow-xl transition-all duration-500 group transform hover:-translate-y-2"
                        >
                          <div className="relative h-48 overflow-hidden">
                            <Image
                              src={news.image || "/placeholder.svg"}
                              alt={news.title}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
                          <CardContent className="p-6">
                            <div className="text-sm text-blue-600 mb-2">{news.date}</div>
                            <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-600 transition-colors">
                              {news.title}
                            </h3>
                            <p className="text-gray-600 mb-4 text-pretty line-clamp-3">{news.excerpt}</p>
                            <Link href={`/berita/${news.id}`}>
                              <Button
                                variant="ghost"
                                className="text-blue-600 hover:text-blue-700 p-0 transform hover:translate-x-2 transition-transform duration-300"
                              >
                                Baca Selengkapnya →
                              </Button>
                            </Link>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {Math.ceil(newsData.length / 3) > 1 && (
              <>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prevNewsSlide}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white shadow-lg border-gray-200 hover:bg-blue-50 transform hover:scale-110 transition-all duration-300"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={nextNewsSlide}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white shadow-lg border-gray-200 hover:bg-blue-50 transform hover:scale-110 transition-all duration-300"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </>
            )}
          </div>
        </div>
      </section>

      <section id="sejarah" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-6 animate-bounce">
              <History className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 text-balance">Sejarah Desa Ciawijapura</h2>
            <p className="text-gray-600 text-lg text-pretty max-w-3xl mx-auto">
              Mengenal lebih dalam tentang asal-usul dan perjalanan sejarah Desa Ciawijapura
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
              <p className="text-justify animate-fade-in-up">
                Desa Ciawijapura memiliki sejarah yang kaya dan menarik. Nama "Ciawijapura" berasal dari bahasa Sunda
                yang terdiri dari kata "Cia" yang berarti air atau sungai, "Wija" yang berarti benih atau bibit, dan
                "Pura" yang berarti kota atau tempat. Secara harfiah, Ciawijapura dapat diartikan sebagai "tempat benih
                di tepi sungai" yang menggambarkan karakteristik geografis desa yang subur dan strategis.
              </p>

              <p className="text-justify animate-fade-in-up animation-delay-200">
                Berdasarkan prasasti yang ditemukan di wilayah desa, Ciawijapura telah dihuni sejak abad ke-15. Prasasti
                tersebut menunjukkan bahwa daerah ini pernah menjadi bagian dari Kerajaan Cirebon dan memiliki peran
                penting dalam jalur perdagangan antara pesisir utara Jawa dengan daerah pedalaman.
              </p>

              <p className="text-justify animate-fade-in-up animation-delay-400">
                Pada masa kolonial Belanda, Ciawijapura berkembang sebagai daerah pertanian yang menghasilkan padi,
                jagung, dan berbagai tanaman palawija. Sistem irigasi tradisional yang dibangun pada masa itu masih
                dapat ditemukan hingga saat ini dan menjadi warisan budaya yang berharga.
              </p>

              <p className="text-justify animate-fade-in-up animation-delay-600">
                Setelah kemerdekaan Indonesia, Desa Ciawijapura terus berkembang dengan mempertahankan nilai-nilai
                tradisional sambil mengadopsi teknologi modern. Saat ini, desa ini dikenal sebagai salah satu desa
                wisata di Kabupaten Cirebon yang menawarkan keindahan alam, kearifan lokal, dan potensi UMKM yang
                berkembang pesat.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-6 animate-pulse">
              <Target className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 text-balance">Visi & Misi</h2>
            <p className="text-gray-600 text-lg text-pretty">
              Komitmen kami untuk membangun Desa Ciawijapura yang TERBAIK
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="p-8 border-gray-200 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2">
              <CardContent className="p-0">
                <div className="flex items-center mb-6">
                  <Eye className="w-8 h-8 text-blue-600 mr-3" />
                  <h3 className="text-2xl font-bold text-gray-800">Motto & Visi</h3>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg mb-6 transform hover:scale-105 transition-transform duration-300">
                  <h4 className="text-xl font-bold text-blue-600 text-center mb-4">MOTTO</h4>
                  <p className="text-3xl font-bold text-blue-600 text-center mb-4">TERBAIK</p>
                  <div className="space-y-2 text-sm">
                    <p className="animate-fade-in-right animation-delay-100">
                      <strong>T</strong>ertib dalam administrasi
                    </p>
                    <p className="animate-fade-in-right animation-delay-200">
                      <strong>E</strong>konomi yang berkembang
                    </p>
                    <p className="animate-fade-in-right animation-delay-300">
                      <strong>R</strong>eligius dan berbudaya
                    </p>
                    <p className="animate-fade-in-right animation-delay-400">
                      <strong>B</strong>ersih dan sehat
                    </p>
                    <p className="animate-fade-in-right animation-delay-500">
                      <strong>A</strong>man dan tentram
                    </p>
                    <p className="animate-fade-in-right animation-delay-600">
                      <strong>I</strong>novatif dan kreatif
                    </p>
                    <p className="animate-fade-in-right animation-delay-700">
                      <strong>K</strong>ompak dan gotong royong
                    </p>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg border border-blue-100">
                  <h4 className="text-lg font-bold text-blue-600 mb-3">VISI</h4>
                  <p className="text-gray-700 text-justify">
                    "Terwujudnya Desa Ciawijapura yang TERBAIK, maju, mandiri, dan sejahtera berdasarkan nilai-nilai
                    religius dan kearifan lokal pada tahun 2030."
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="p-8 border-gray-200 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2">
              <CardContent className="p-0">
                <div className="flex items-center mb-6">
                  <Target className="w-8 h-8 text-blue-600 mr-3" />
                  <h3 className="text-2xl font-bold text-gray-800">Misi</h3>
                </div>
                <div className="space-y-4">
                  {[
                    "Meningkatkan kualitas pelayanan publik yang prima dan transparan",
                    "Mengembangkan potensi ekonomi desa melalui UMKM dan pariwisata",
                    "Melestarikan nilai-nilai religius dan budaya lokal",
                    "Menciptakan lingkungan yang bersih, sehat, dan berkelanjutan",
                    "Membangun keamanan dan ketertiban yang kondusif",
                    "Mendorong inovasi dan kreativitas masyarakat",
                    "Memperkuat solidaritas dan gotong royong",
                    "Meningkatkan kualitas sumber daya manusia",
                    "Mengoptimalkan pemanfaatan teknologi informasi",
                    "Membangun infrastruktur yang memadai dan berkelanjutan",
                  ].map((misi, index) => (
                    <div
                      key={index}
                      className="flex items-start animate-fade-in-left"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5 flex-shrink-0 transform hover:scale-125 transition-transform duration-300">
                        {index + 1}
                      </div>
                      <p className="text-gray-700 text-sm">{misi}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-6 animate-bounce">
              <Mountain className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 text-balance">Wisata Desa</h2>
            <p className="text-gray-600 text-lg text-pretty">
              Destinasi wisata menarik yang dapat Anda kunjungi di Desa Ciawijapura
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tourismData.map((tourism, index) => (
              <Card
                key={tourism.id}
                className="overflow-hidden hover:shadow-xl transition-all duration-500 group transform hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={tourism.image || "/placeholder.svg"}
                    alt={tourism.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-semibold mb-3 text-balance group-hover:text-blue-600 transition-colors">
                    {tourism.name}
                  </h3>
                  <p className="text-gray-600 mb-4 text-pretty">{tourism.description}</p>
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <MapPin className="w-4 h-4 mr-2" />
                    {tourism.location}
                  </div>
                  <div className="aspect-video rounded-lg overflow-hidden">
                    <iframe
                      src={tourism.mapUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={`Peta ${tourism.name}`}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div className="animate-fade-in-left">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 text-balance">UMKM Desa</h2>
              <p className="text-gray-600 text-lg text-pretty">
                Produk unggulan dan usaha mikro kecil menengah dari masyarakat Desa Ciawijapura
              </p>
            </div>
            <Link href="/umkm">
              <Button
                variant="outline"
                className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white bg-transparent transform hover:scale-105 transition-all duration-300"
              >
                Lihat Semua
              </Button>
            </Link>
          </div>

          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${umkmSlide * 100}%)` }}
              >
                {Array.from({ length: Math.ceil(umkmData.length / 3) }).map((_, slideIndex) => (
                  <div key={slideIndex} className="w-full flex-shrink-0">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {umkmData.slice(slideIndex * 3, (slideIndex + 1) * 3).map((umkm) => (
                        <Card
                          key={umkm.id}
                          className="overflow-hidden hover:shadow-xl transition-all duration-500 group transform hover:-translate-y-2"
                        >
                          <div className="relative h-48 overflow-hidden">
                            <Image
                              src={umkm.image || "/placeholder.svg"}
                              alt={umkm.name}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
                          <CardContent className="p-6">
                            <h3 className="text-xl font-semibold mb-2 text-balance group-hover:text-blue-600 transition-colors">
                              {umkm.name}
                            </h3>
                            <p className="text-2xl font-bold text-blue-600 mb-3">{umkm.price}</p>
                            <p className="text-gray-600 mb-4 text-pretty line-clamp-3">{umkm.description}</p>
                            <div className="flex gap-2">
                              {umkm.whatsapp && (
                                <Button
                                  size="sm"
                                  className="bg-green-600 hover:bg-green-700 transform hover:scale-105 transition-all duration-300"
                                >
                                  WhatsApp
                                </Button>
                              )}
                              {umkm.facebook && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transform hover:scale-105 transition-all duration-300 bg-transparent"
                                >
                                  Facebook
                                </Button>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {Math.ceil(umkmData.length / 3) > 1 && (
              <>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prevUmkmSlide}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white shadow-lg border-gray-200 hover:bg-blue-50 transform hover:scale-110 transition-all duration-300"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={nextUmkmSlide}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white shadow-lg border-gray-200 hover:bg-blue-50 transform hover:scale-110 transition-all duration-300"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-6 animate-bounce">
              <MapPin className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 text-balance">Peta Desa Ciawijapura</h2>
            <p className="text-gray-600 text-lg text-pretty">
              Lokasi strategis Desa Ciawijapura di Kecamatan Susukanlebak, Kabupaten Cirebon
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="overflow-hidden border-gray-200 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2">
              <CardContent className="p-0">
                <div className="aspect-video">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15840.123456789!2d108.5!3d-6.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCiawijapura%2C%20Susukanlebak%2C%20Cirebon!5e0!3m2!1sen!2sid!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Peta Desa Ciawijapura"
                  />
                </div>
              </CardContent>
            </Card>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6 border-gray-200 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-left">
                <CardContent className="p-0">
                  <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <MapPin className="w-6 h-6 text-blue-600 mr-2 animate-pulse" />
                    Informasi Lokasi
                  </h3>
                  <div className="space-y-3 text-gray-700">
                    <div className="flex items-center animate-slide-in-right animation-delay-100">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      <p>
                        <strong>Desa:</strong> Ciawijapura
                      </p>
                    </div>
                    <div className="flex items-center animate-slide-in-right animation-delay-200">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      <p>
                        <strong>Kecamatan:</strong> Susukanlebak
                      </p>
                    </div>
                    <div className="flex items-center animate-slide-in-right animation-delay-300">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      <p>
                        <strong>Kabupaten:</strong> Cirebon
                      </p>
                    </div>
                    <div className="flex items-center animate-slide-in-right animation-delay-400">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      <p>
                        <strong>Provinsi:</strong> Jawa Barat
                      </p>
                    </div>
                    <div className="flex items-center animate-slide-in-right animation-delay-500">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      <p>
                        <strong>Kode Pos:</strong> 45183
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-6 border-gray-200 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-right">
                <CardContent className="p-0">
                  <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <div className="w-6 h-6 text-blue-600 mr-2">🚗</div>
                    Akses Transportasi
                  </h3>
                  <div className="space-y-3 text-gray-700">
                    <div className="flex items-center animate-slide-in-left animation-delay-100">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-3 animate-ping"></div>
                      <p>
                        <strong>Dari Cirebon:</strong> ± 45 km (1 jam)
                      </p>
                    </div>
                    <div className="flex items-center animate-slide-in-left animation-delay-200">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-3 animate-ping"></div>
                      <p>
                        <strong>Dari Jakarta:</strong> ± 250 km (4 jam)
                      </p>
                    </div>
                    <div className="flex items-center animate-slide-in-left animation-delay-300">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-3 animate-ping"></div>
                      <p>
                        <strong>Dari Bandung:</strong> ± 180 km (3 jam)
                      </p>
                    </div>
                    <div className="flex items-center animate-slide-in-left animation-delay-400">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-3 animate-ping"></div>
                      <p>
                        <strong>Transportasi:</strong> Bus, Travel, Kendaraan Pribadi
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="animate-fade-in-up">
              <h3 className="text-xl font-bold mb-4">Desa Ciawijapura</h3>
              <p className="text-gray-300 text-pretty">
                Desa yang kaya akan sejarah dan budaya di Kecamatan Susukanlebak, Kabupaten Cirebon.
              </p>
            </div>
            <div className="animate-fade-in-up animation-delay-200">
              <h3 className="text-xl font-bold mb-4">Navigasi</h3>
              <div className="space-y-2">
                <Link
                  href="/"
                  className="block text-gray-300 hover:text-white transition-colors transform hover:translate-x-2 duration-300"
                >
                  Beranda
                </Link>
                <Link
                  href="/wisata"
                  className="block text-gray-300 hover:text-white transition-colors transform hover:translate-x-2 duration-300"
                >
                  Wisata
                </Link>
                <Link
                  href="/berita"
                  className="block text-gray-300 hover:text-white transition-colors transform hover:translate-x-2 duration-300"
                >
                  Berita
                </Link>
                <Link
                  href="/umkm"
                  className="block text-gray-300 hover:text-white transition-colors transform hover:translate-x-2 duration-300"
                >
                  UMKM
                </Link>
              </div>
            </div>
            <div className="animate-fade-in-up animation-delay-400">
              <h3 className="text-xl font-bold mb-4">Kontak</h3>
              <div className="text-gray-300 space-y-2">
                <p>Kecamatan Susukanlebak</p>
                <p>Kabupaten Cirebon</p>
                <p>Jawa Barat, Indonesia</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Desa Ciawijapura. Semua hak dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
