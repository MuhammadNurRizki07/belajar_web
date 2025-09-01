"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Plus, Edit, Trash2, Search, Phone, Facebook, Instagram, Music } from "lucide-react"
import Link from "next/link"
import AdminLayout from "@/components/admin-layout"
import { umkmData, deleteUMKM } from "@/lib/data"

export default function AdminUMKMPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const filteredUMKM = umkmData.filter(
    (umkm) =>
      umkm.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      umkm.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleDelete = (id: string) => {
    deleteUMKM(id)
    setDeleteId(null)
    // Force re-render by updating search term
    setSearchTerm((prev) => prev + " ")
    setSearchTerm((prev) => prev.trim())
  }

  return (
    <AdminLayout title="Kelola UMKM">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              type="text"
              placeholder="Cari UMKM..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Link href="/admin/umkm/tambah">
            <Button className="bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4 mr-2" />
              Tambah UMKM
            </Button>
          </Link>
        </div>

        {/* UMKM List */}
        <div className="grid grid-cols-1 gap-6">
          {filteredUMKM.map((umkm) => (
            <Card key={umkm.id}>
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="relative w-full lg:w-48 h-32 rounded-lg overflow-hidden flex-shrink-0">
                    <Image src={umkm.image || "/placeholder.svg"} alt={umkm.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-semibold text-gray-900 text-balance">{umkm.name}</h3>
                      <Badge variant="secondary" className="text-green-600 bg-green-100">
                        {umkm.price}
                      </Badge>
                    </div>
                    <p className="text-gray-600 mb-4 text-pretty line-clamp-2">{umkm.description}</p>

                    {/* Social Media Links */}
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="flex items-center text-green-600">
                        <Phone className="w-4 h-4 mr-1" />
                        <span className="text-sm">{umkm.whatsapp}</span>
                      </div>
                      {umkm.facebook && (
                        <div className="flex items-center text-blue-600">
                          <Facebook className="w-4 h-4 mr-1" />
                          <span className="text-sm">{umkm.facebook}</span>
                        </div>
                      )}
                      {umkm.instagram && (
                        <div className="flex items-center text-pink-600">
                          <Instagram className="w-4 h-4 mr-1" />
                          <span className="text-sm">{umkm.instagram}</span>
                        </div>
                      )}
                      {umkm.tiktok && (
                        <div className="flex items-center text-gray-800">
                          <Music className="w-4 h-4 mr-1" />
                          <span className="text-sm">{umkm.tiktok}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center space-x-2">
                      <Link href={`/admin/umkm/edit/${umkm.id}`}>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setDeleteId(umkm.id)}
                        className="text-red-600 border-red-200 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Hapus
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredUMKM.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-gray-500 text-lg">
                {searchTerm ? "Tidak ada UMKM yang ditemukan." : "Belum ada UMKM. Tambah UMKM pertama Anda!"}
              </p>
              {!searchTerm && (
                <Link href="/admin/umkm/tambah" className="mt-4 inline-block">
                  <Button className="bg-green-600 hover:bg-green-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Tambah UMKM
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus UMKM</AlertDialogTitle>
            <AlertDialogDescription>
              Apakah Anda yakin ingin menghapus UMKM ini? Tindakan ini tidak dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteId && handleDelete(deleteId)}
              className="bg-red-600 hover:bg-red-700"
            >
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AdminLayout>
  )
}
