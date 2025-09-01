"use client"

import type React from "react"
import { use, useState, useEffect } from "react"   // ⬅️ tambahkan `use`
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Save, X } from "lucide-react"
import Link from "next/link"
import AdminLayout from "@/components/admin-layout"
import { umkmData, updateUMKM } from "@/lib/data"
import { notFound } from "next/navigation"

interface EditUMKMPageProps {
  params: Promise<{
    id: string
  }>
}

export default function EditUMKMPage({ params }: EditUMKMPageProps) {
  // ⬅️ unwrap params
  const { id } = use(params)

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    whatsapp: "",
    facebook: "",
    instagram: "",
    tiktok: "",
  })
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  useEffect(() => {
    const umkm = umkmData.find((item) => item.id === id)
    if (!umkm) {
      notFound()
    } else {
      setFormData({
        name: umkm.name,
        description: umkm.description,
        price: umkm.price,
        image: umkm.image,
        whatsapp: umkm.whatsapp,
        facebook: umkm.facebook || "",
        instagram: umkm.instagram || "",
        tiktok: umkm.tiktok || "",
      })
      setImagePreview(umkm.image)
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
      if (!formData.name || !formData.description || !formData.price || !formData.whatsapp) {
        setError("Nama, deskripsi, harga, dan WhatsApp wajib diisi")
        return
      }

      updateUMKM(id, {
        name: formData.name,
        description: formData.description,
        price: formData.price,
        image: formData.image || `/umkm-placeholder-${Date.now()}.png`,
        whatsapp: formData.whatsapp,
        facebook: formData.facebook || undefined,
        instagram: formData.instagram || undefined,
        tiktok: formData.tiktok || undefined,
      })

      router.push("/admin/umkm")
    } catch (err) {
      setError("Terjadi kesalahan saat menyimpan UMKM")
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <AdminLayout title="Edit UMKM">
      <div className="space-y-6">
        {/* Back Button */}
        <Link href="/admin/umkm">
          <Button variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali ke Daftar UMKM
          </Button>
        </Link>

        {/* Form */}
        <Card>
          <CardHeader>
            <CardTitle className="text-balance">Edit UMKM</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama UMKM *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Masukkan nama UMKM"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">Harga *</Label>
                  <Input
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="Contoh: Rp 15.000 - Rp 25.000"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Deskripsi *</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Masukkan deskripsi produk UMKM"
                  rows={4}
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
                      className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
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

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Kontak & Media Sosial</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="whatsapp">WhatsApp *</Label>
                    <Input
                      id="whatsapp"
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleChange}
                      placeholder="Contoh: 081234567890"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="facebook">Facebook</Label>
                    <Input
                      id="facebook"
                      name="facebook"
                      value={formData.facebook}
                      onChange={handleChange}
                      placeholder="Contoh: namaumkm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="instagram">Instagram</Label>
                    <Input
                      id="instagram"
                      name="instagram"
                      value={formData.instagram}
                      onChange={handleChange}
                      placeholder="Contoh: @nama_umkm"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tiktok">TikTok</Label>
                    <Input
                      id="tiktok"
                      name="tiktok"
                      value={formData.tiktok}
                      onChange={handleChange}
                      placeholder="Contoh: @nama_umkm"
                    />
                  </div>
                </div>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="flex items-center space-x-4">
                <Button type="submit" disabled={isLoading} className="bg-green-600 hover:bg-green-700">
                  <Save className="w-4 h-4 mr-2" />
                  {isLoading ? "Menyimpan..." : "Simpan Perubahan"}
                </Button>
                <Link href="/admin/umkm">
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
