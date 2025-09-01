"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { isAuthenticated, logout } from "@/lib/auth"
import { useRouter } from "next/navigation"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null) // ✅ default null
  const router = useRouter()

  useEffect(() => {
    // ✅ pastikan hanya jalan di client
    setIsLoggedIn(isAuthenticated())
  }, [])

  const handleLogout = () => {
    logout()
    router.push("/")
    setIsOpen(false)
    setIsLoggedIn(false)
  }

  const navItems = [
    { href: "/", label: "Beranda" },
    { href: "/wisata", label: "Wisata" },
    { href: "/berita", label: "Berita" },
    { href: "/umkm", label: "UMKM" },
  ]

  return (
    <nav className="bg-black/20 backdrop-blur-md text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-sm sm:text-lg md:text-xl font-bold">Desa Ciawijapura</div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-blue-200 transition-colors duration-200"
              >
                {item.label}
              </Link>
            ))}

            {isLoggedIn ? (
              <div className="flex items-center space-x-4">
                <Link href="/admin" className="hover:text-blue-200">
                  Dashboard
                </Link>
                <Button
                  onClick={handleLogout}
                  variant="outline"
                  size="sm"
                  className="text-white border-white hover:bg-white hover:text-gray-800 bg-transparent"
                >
                  Logout
                </Button>
              </div>
            ) : isLoggedIn === false ? ( // ✅ render login hanya kalau sudah tau false
              <Link href="/login">
                <Button
                  variant="outline"
                  size="sm"
                  className="text-white border-white hover:bg-white hover:text-gray-800 bg-transparent"
                >
                  Login Admin
                </Button>
              </Link>
            ) : null}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:bg-white/20"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-3 py-2 hover:bg-white/20 rounded transition-colors duration-200"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}

              {isLoggedIn ? (
                <>
                  <Link
                    href="/admin"
                    className="block px-3 py-2 hover:bg-white/20 rounded"
                    onClick={() => setIsOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <Button
                    onClick={handleLogout}
                    variant="outline"
                    size="sm"
                    className="mx-3 text-white border-white hover:bg-white hover:text-gray-800 bg-transparent"
                  >
                    Logout
                  </Button>
                </>
              ) : isLoggedIn === false ? (
                <Link href="/login" className="block px-3 py-2" onClick={() => setIsOpen(false)}>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-white border-white hover:bg-white hover:text-gray-800 bg-transparent"
                  >
                    Login Admin
                  </Button>
                </Link>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
