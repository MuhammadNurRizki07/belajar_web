"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import Navbar from "@/components/navbar"
import { newsData } from "@/lib/data"

export default function BeritaPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [backgroundSlide, setBackgroundSlide] = useState(0)

  const backgroundImages = ["/village-landscape-1.png", "/village-landscape-2.png", "/village-landscape-3.png"]

  // Auto slide untuk background hero
  useEffect(() => {
    const interval = setInterval(() => {
      setBackgroundSlide((prev) => (prev + 1) % backgroundImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  // Filter berita berdasarkan pencarian
  const filteredNews = newsData.filter((news) => {
    const query = searchTerm.toLowerCase()
    return news.title.toLowerCase().includes(query) || news.content.toLowerCase().includes(query)
  })

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section dengan background slide */}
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
                src={image}
                alt={`Background ${index + 1}`}
                fill
                className="object-cover"
                priority={index === 0}
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in-up">Berita Terkini</h1>
          <p className="text-lg md:text-xl opacity-90 animate-fade-in-up animation-delay-200">
            Informasi dan perkembangan terbaru dari Desa Ciawijapura
          </p>
        </div>

        {/* Navigation dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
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

      {/* Search + News List */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="mb-12">
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Cari berita..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-3 w-full border-blue-200 focus:border-blue-500"
              />
            </div>
          </div>

          {/* News Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((news) => (
              <Card
                key={news.id}
                className="overflow-hidden hover:shadow-lg transition-all duration-300 group"
              >
                <div className="relative h-48">
                  <Image
                    src={news.image || "/placeholder.svg"}
                    alt={news.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="text-sm text-blue-600 mb-2">{news.date}</div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-600 transition-colors">
                    {news.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{news.excerpt}</p>
                  <Link href={`/berita/${news.id}`} className="text-blue-600 hover:text-blue-700 font-medium">
                    Baca Selengkapnya →
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Empty state */}
          {filteredNews.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Tidak ada berita yang ditemukan.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
