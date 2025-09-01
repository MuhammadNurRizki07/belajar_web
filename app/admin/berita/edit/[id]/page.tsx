"use client"


import { useState, useEffect } from "react"
import { useRouter, notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Save, X } from "lucide-react"
import Link from "next/link"
import AdminLayout from "@/components/admin-layout"
import { newsData, updateNews } from "@/lib/data"

interface EditBeritaPageProps {
  params: Promise<{ id: string }>
}

export default function EditBeritaPage({ params }: EditBeritaPageProps) {
  // ✅ unwrap params pakai state & useEffect
  const [id, setId] = useState<string>("")
  useEffect(() => {
    params.then((p) => setId(p.id))
  }, [params])

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    excerpt: "",
    image: "",
    date: "",
  })
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  // ✅ load data berita hanya kalau id sudah siap
  useEffect(() => {
    if (!id) return
    const news = newsData.find((item) => item.id === id)
    if (!news) {
      notFound()
    } else {
      setFormData({
        title: news.title,
        content: news.content,
        excerpt: news.excerpt,
        image: news.image,
        date: news.date,
      })
      setImagePreview(news.image)
    }
  }, [id])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result as string
        setImagePreview(result)
        setFormData((prev) => ({ ...prev, image: result }))
      }
      reader.readAsDataURL(file)
    }
  }

  const removeFile = () => {
    setSelectedFile(null)
    setImagePreview("")
    setFormData((prev) => ({ ...prev, image: "" }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      if (!formData.title || !formData.content || !formData.excerpt) {
        setError("Semua field wajib diisi")
        return
      }

      updateNews(id, {
        title: formData.title,
        content: formData.content,
        excerpt: formData.excerpt,
        image: formData.image || `/news-placeholder-${Date.now()}.png`,
        date: formData.date,
      })

      router.push("/admin/berita")
    } catch (err) {
      setError("Terjadi kesalahan saat menyimpan berita")
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <AdminLayout title="Edit Berita">
      <div className="space-y-6">
        {/* Back Button */}
        <Link href="/admin/berita">
          <Button variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali ke Daftar Berita
          </Button>
        </Link>

        {/* Form */}
        <Card>
          <CardHeader>
            <CardTitle className="text-balance">Edit Berita</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Judul Berita *</Label>
                  <Input
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Masukkan judul berita"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Tanggal</Label>
                  <Input id="date" name="date" type="date" value={formData.date} onChange={handleChange} required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="excerpt">Ringkasan *</Label>
                <Textarea
                  id="excerpt"
                  name="excerpt"
                  value={formData.excerpt}
                  onChange={handleChange}
                  placeholder="Masukkan ringkasan berita (akan ditampilkan di halaman utama)"
                  rows={3}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Isi Berita *</Label>
                <Textarea
                  id="content"
                  name="content"
                  value={formData.content}
                  onChange={handleChange}
                  placeholder="Masukkan isi berita lengkap"
                  rows={8}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Upload Gambar</Label>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <Input
                      id="image"
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                    {(selectedFile || imagePreview) && (
                      <Button type="button" variant="outline" size="sm" onClick={removeFile}>
                        <X className="w-4 h-4 mr-2" />
                        Hapus
                      </Button>
                    )}
                  </div>

                  {imagePreview && (
                    <div className="relative w-32 h-32 border rounded-lg overflow-hidden">
                      <img
                        src={imagePreview || "/placeholder.svg"}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <p className="text-sm text-gray-500">
                    Pilih gambar baru dari galeri atau file explorer. Format yang didukung: JPG, PNG, GIF.
                  </p>
                </div>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="flex items-center space-x-4">
                <Button type="submit" disabled={isLoading} className="bg-blue-600 hover:bg-blue-700">
                  <Save className="w-4 h-4 mr-2" />
                  {isLoading ? "Menyimpan..." : "Simpan Perubahan"}
                </Button>
                <Link href="/admin/berita">
                  <Button type="button" variant="outline">
                    Batal
                  </Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
