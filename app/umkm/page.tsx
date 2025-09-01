"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Search, Phone, Facebook, Instagram, Music } from "lucide-react"
import Navbar from "@/components/navbar"
import { umkmData, type UMKMItem } from "@/lib/data"

export default function UMKMPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedUMKM, setSelectedUMKM] = useState<UMKMItem | null>(null)
  const [backgroundSlide, setBackgroundSlide] = useState(0)

  const backgroundImages = ["/village-landscape-1.png", "/village-landscape-2.png", "/village-landscape-3.png"]

  useEffect(() => {
    const interval = setInterval(() => {
      setBackgroundSlide((prev) => (prev + 1) % backgroundImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const filteredUMKM = umkmData.filter(
    (umkm) =>
      umkm.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      umkm.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const openWhatsApp = (phone: string) => {
    window.open(`https://wa.me/${phone.replace(/\D/g, "")}`, "_blank")
  }

  const openSocialMedia = (platform: string, handle: string) => {
    let url = ""
    switch (platform) {
      case "facebook":
        url = `https://facebook.com/${handle}`
        break
      case "instagram":
        url = `https://instagram.com/${handle.replace("@", "")}`
        break
      case "tiktok":
        url = `https://tiktok.com/${handle.replace("@", "")}`
        break
    }
    if (url) window.open(url, "_blank")
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance animate-fade-in-up">UMKM Desa</h1>
          <p className="text-lg md:text-xl opacity-90 text-pretty animate-fade-in-up animation-delay-200">
            Produk unggulan dan usaha kreatif masyarakat Desa Ciawijapura
          </p>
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

      {/* Search and UMKM Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="mb-12">
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Cari UMKM..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-3 w-full border-gray-200 focus:border-blue-500 transform focus:scale-105 transition-all duration-300"
              />
            </div>
          </div>

          {/* UMKM Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredUMKM.map((umkm, index) => (
              <Card
                key={umkm.id}
                className="overflow-hidden hover:shadow-xl transition-all duration-500 group cursor-pointer transform hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => setSelectedUMKM(umkm)}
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
                  <h3 className="text-xl font-semibold mb-3 text-balance group-hover:text-blue-600 transition-colors">
                    {umkm.name}
                  </h3>
                  <p className="text-gray-600 mb-4 text-pretty line-clamp-3">{umkm.description}</p>
                  <div className="text-lg font-semibold text-blue-600">{umkm.price}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredUMKM.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Tidak ada UMKM yang ditemukan.</p>
            </div>
          )}
        </div>
      </section>

      {/* UMKM Detail Dialog */}
      <Dialog open={!!selectedUMKM} onOpenChange={() => setSelectedUMKM(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedUMKM && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl text-blue-600 text-balance">{selectedUMKM.name}</DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <Image
                    src={selectedUMKM.image || "/placeholder.svg"}
                    alt={selectedUMKM.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Deskripsi</h3>
                  <p className="text-gray-700 text-pretty">{selectedUMKM.description}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Harga</h3>
                  <p className="text-xl font-bold text-blue-600">{selectedUMKM.price}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-4">Kontak & Media Sosial</h3>
                  <div className="flex flex-wrap gap-3">
                    <Button
                      onClick={() => openWhatsApp(selectedUMKM.whatsapp)}
                      className="bg-green-600 hover:bg-green-700 transform hover:scale-105 transition-all duration-300"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      WhatsApp
                    </Button>
                    {selectedUMKM.facebook && (
                      <Button
                        onClick={() => openSocialMedia("facebook", selectedUMKM.facebook!)}
                        className="bg-blue-600 hover:bg-blue-700 transform hover:scale-105 transition-all duration-300"
                      >
                        <Facebook className="w-4 h-4 mr-2" />
                        Facebook
                      </Button>
                    )}
                    {selectedUMKM.instagram && (
                      <Button
                        onClick={() => openSocialMedia("instagram", selectedUMKM.instagram!)}
                        className="bg-pink-600 hover:bg-pink-700 transform hover:scale-105 transition-all duration-300"
                      >
                        <Instagram className="w-4 h-4 mr-2" />
                        Instagram
                      </Button>
                    )}
                    {selectedUMKM.tiktok && (
                      <Button
                        onClick={() => openSocialMedia("tiktok", selectedUMKM.tiktok!)}
                        className="bg-black hover:bg-gray-800 transform hover:scale-105 transition-all duration-300"
                      >
                        <Music className="w-4 h-4 mr-2" />
                        TikTok
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
