import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar } from "lucide-react"
import Navbar from "@/components/navbar"
import { newsData } from "@/lib/data"
import { notFound } from "next/navigation"

interface BeritaDetailPageProps {
  params: {
    id: string
  }
}

export default function BeritaDetailPage({ params }: BeritaDetailPageProps) {
  const news = newsData.find((item) => item.id === params.id)

  if (!news) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <article className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <div className="mb-8">
            <Link href="/berita">
              <Button variant="ghost" className="text-blue-600 hover:text-blue-700">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Kembali ke Berita
              </Button>
            </Link>
          </div>

          {/* Article Header */}
          <header className="mb-8">
            <div className="flex items-center space-x-2 text-blue-600 mb-4">
              <Calendar className="w-4 h-4" />
              <time className="text-sm">{news.date}</time>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-balance">{news.title}</h1>
          </header>

          {/* Featured Image */}
          <div className="relative h-64 md:h-96 rounded-lg overflow-hidden shadow-lg mb-8">
            <Image src={news.image || "/placeholder.svg"} alt={news.title} fill className="object-cover" />
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed text-pretty">{news.content}</p>
          </div>

          {/* Share Section */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <Link href="/berita">
                <Button
                  variant="outline"
                  className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white bg-transparent"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Berita Lainnya
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}
