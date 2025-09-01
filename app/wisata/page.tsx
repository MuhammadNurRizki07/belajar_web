"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin } from "lucide-react"
import Image from "next/image"
import Navbar from "@/components/navbar"

export default function WisataPage() {
  const [backgroundSlide, setBackgroundSlide] = useState(0)

  const backgroundImages = ["/village-landscape-1.png", "/village-landscape-2.png", "/village-landscape-3.png"]

  useEffect(() => {
    const interval = setInterval(() => {
      setBackgroundSlide((prev) => (prev + 1) % backgroundImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const destinations = [
    {
      name: "Gunung Singkil",
      description:
        "Destinasi wisata alam dengan pemandangan yang menakjubkan. Gunung Singkil menawarkan pengalaman hiking yang menyenangkan dengan panorama alam yang indah dan udara yang sejuk.",
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.6!2d108.5!3d-6.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNDInMDAuMCJTIDEwOMKwMzAnMDAuMCJF!5e0!3m2!1sen!2sid!4v1234567890",
      image: "/mountain-singkil.png",
    },
    {
      name: "Saung Tani",
      description:
        "Wisata agro yang menampilkan kehidupan pertanian tradisional. Pengunjung dapat menikmati suasana pedesaan yang asri, belajar tentang pertanian, dan menikmati kuliner khas desa.",
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.6!2d108.51!3d-6.71!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNDInMzYuMCJTIDEwOMKwMzAnMzYuMCJF!5e0!3m2!1sen!2sid!4v1234567891",
      image: "/saung-tani.png",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance animate-fade-in-up">Destinasi Wisata</h1>
          <p className="text-lg md:text-xl opacity-90 text-pretty animate-fade-in-up animation-delay-200">
            Jelajahi keindahan alam dan budaya Desa Ciawijapura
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

      {/* Destinations Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {destinations.map((destination, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center`}>
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <Card className="h-full hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2">
                    <CardContent className="p-8">
                      <div className="flex items-center space-x-2 mb-4">
                        <MapPin className="w-6 h-6 text-blue-600 animate-pulse" />
                        <h2 className="text-2xl md:text-3xl font-bold text-blue-600 text-balance">
                          {destination.name}
                        </h2>
                      </div>
                      <p className="text-gray-700 leading-relaxed mb-6 text-pretty animate-fade-in-up">
                        {destination.description}
                      </p>

                      {/* Google Maps Embed */}
                      <div className="aspect-video rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300">
                        <iframe
                          src={destination.mapUrl}
                          width="100%"
                          height="100%"
                          style={{ border: 0 }}
                          allowFullScreen
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          title={`Peta ${destination.name}`}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="relative h-64 lg:h-96 rounded-lg overflow-hidden shadow-lg group">
                    <Image
                      src={destination.image || "/placeholder.svg"}
                      alt={destination.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
