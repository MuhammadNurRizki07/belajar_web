// Static authentication system for Desa Ciawijapura admin
export interface User {
  username: string
  password: string
}

// Static admin credentials
const ADMIN_USER: User = {
  username: "admin",
  password: "Desaciawijapura2025",
}

export function validateLogin(username: string, password: string): boolean {
  const currentCredentials = getStoredCredentials()
  return username === currentCredentials.username && password === currentCredentials.password
}

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false
  return localStorage.getItem("isAdminLoggedIn") === "true"
}

export function login(username: string, password: string): boolean {
  if (validateLogin(username, password)) {
    localStorage.setItem("isAdminLoggedIn", "true")
    return true
  }
  return false
}

export function logout(): void {
  localStorage.removeItem("isAdminLoggedIn")
}

export function changePassword(newPassword: string): void {
  // In a real app, this would update the database
  // For static implementation, we'll just show success
  console.log("Password changed to:", newPassword)
}

export function changeCredentials(newUsername: string, newPassword: string): void {
  // Update the admin credentials
  ADMIN_USER.username = newUsername
  ADMIN_USER.password = newPassword

  // Store in localStorage for persistence
  localStorage.setItem("adminUsername", newUsername)
  localStorage.setItem("adminPassword", newPassword)
}

export function getStoredCredentials(): User {
  if (typeof window === "undefined") return ADMIN_USER

  const storedUsername = localStorage.getItem("adminUsername")
  const storedPassword = localStorage.getItem("adminPassword")

  if (storedUsername && storedPassword) {
    return {
      username: storedUsername,
      password: storedPassword,
    }
  }

  return ADMIN_USER
}
