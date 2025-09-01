"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Newspaper, Store, Users, TrendingUp, Settings } from "lucide-react"
import Link from "next/link"
import AdminLayout from "@/components/admin-layout"
import { newsData, umkmData } from "@/lib/data"
import { changeCredentials } from "@/lib/auth"

export default function AdminDashboard() {
  const [showChangePassword, setShowChangePassword] = useState(false)
  const [newUsername, setNewUsername] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")
  const [changeSuccess, setChangeSuccess] = useState("")

  const stats = [
    {
      title: "Total Berita",
      value: newsData.length,
      icon: Newspaper,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Total UMKM",
      value: umkmData.length,
      icon: Store,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Penduduk",
      value: "4.416",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Luas Wilayah",
      value: "2.155 Ha",
      icon: TrendingUp,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ]

  const handleChangeCredentials = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setChangeSuccess("")

    if (newPassword !== confirmPassword) {
      setError("Password konfirmasi tidak cocok")
      return
    }

    if (newPassword.length < 6) {
      setError("Password minimal 6 karakter")
      return
    }

    if (newUsername.length < 3) {
      setError("Username minimal 3 karakter")
      return
    }

    try {
      changeCredentials(newUsername, newPassword)
      setChangeSuccess("Username dan password berhasil diubah!")
      setNewUsername("")
      setNewPassword("")
      setConfirmPassword("")

      setTimeout(() => {
        setShowChangePassword(false)
        setChangeSuccess("")
      }, 2000)
    } catch (err) {
      setError("Terjadi kesalahan saat mengubah kredensial")
    }
  }

  return (
    <AdminLayout title="Dashboard">
      <div className="space-y-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-balance">Kelola Berita</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4 text-pretty">
                Tambah, edit, atau hapus berita dan informasi terkini untuk masyarakat.
              </p>
              <Link href="/admin/berita">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">Kelola Berita</Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-balance">Kelola UMKM</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4 text-pretty">
                Tambah, edit, atau hapus data UMKM dan produk unggulan desa.
              </p>
              <Link href="/admin/umkm">
                <Button className="w-full bg-green-600 hover:bg-green-700">Kelola UMKM</Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-balance">Pengaturan</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4 text-pretty">Ubah username dan password admin untuk keamanan sistem.</p>
              <Dialog open={showChangePassword} onOpenChange={setShowChangePassword}>
                <DialogTrigger asChild>
                  <Button className="w-full bg-gray-600 hover:bg-gray-700">
                    <Settings className="w-4 h-4 mr-2" />
                    Ganti Password
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Ganti Username & Password</DialogTitle>
                    <DialogDescription>Masukkan username dan password baru untuk admin</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleChangeCredentials} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="newUsername">Username Baru</Label>
                      <Input
                        id="newUsername"
                        type="text"
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                        required
                        placeholder="Masukkan username baru"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="newPassword">Password Baru</Label>
                      <Input
                        id="newPassword"
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                        placeholder="Minimal 6 karakter"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Konfirmasi Password</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        placeholder="Ulangi password baru"
                      />
                    </div>

                    {error && (
                      <Alert variant="destructive">
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                    )}

                    {changeSuccess && (
                      <Alert className="border-green-200 bg-green-50">
                        <AlertDescription className="text-green-800">{changeSuccess}</AlertDescription>
                      </Alert>
                    )}

                    <Button type="submit" className="w-full bg-gray-600 hover:bg-gray-700">
                      Ubah Kredensial
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg text-balance">Aktivitas Terbaru</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg">
                <Newspaper className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-medium text-gray-900">Berita terbaru ditambahkan</p>
                  <p className="text-sm text-gray-600">
                    {newsData[0]?.title || "Belum ada berita"} - {newsData[0]?.date || ""}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg">
                <Store className="w-5 h-5 text-green-600" />
                <div>
                  <p className="font-medium text-gray-900">UMKM terbaru ditambahkan</p>
                  <p className="text-sm text-gray-600">{umkmData[0]?.name || "Belum ada UMKM"}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
