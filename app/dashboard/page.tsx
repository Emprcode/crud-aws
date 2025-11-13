"use client"

import { useState } from "react"
import AddUserForm from "@/components/add-user-form"
import UsersTable from "@/components/users-table"
import type { User } from "@/types/user"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

export default function Dashboard() {
  const [users, setUsers] = useState<User[]>([])
  const [isFormOpen, setIsFormOpen] = useState(false)

  const handleAddUser = async (userData: Omit<User, "id">) => {
    try {
      const response = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      })

      if (response.ok) {
        const newUser = await response.json()
        setUsers([...users, newUser])
        setIsFormOpen(false)
      }
    } catch (error) {
      console.error("Error adding user:", error)
    }
  }

  const handleDeleteUser = async (id: string) => {
    try {
      const response = await fetch(`/api/users/${id}`, { method: "DELETE" })
      if (response.ok) {
        setUsers(users.filter((user) => user.id !== id))
      }
    } catch (error) {
      console.error("Error deleting user:", error)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border/40 bg-card sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-1 text-primary hover:text-primary/80 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="text-sm">Back</span>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Team Management</h1>
                <p className="text-sm text-foreground/60">Manage your team members and their information</p>
              </div>
            </div>
            <button
              onClick={() => setIsFormOpen(true)}
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              + Add User
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {isFormOpen && (
          <div className="mb-8 bg-card border border-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-foreground">Add New User</h2>
              <button
                onClick={() => setIsFormOpen(false)}
                className="text-foreground/60 hover:text-foreground transition-colors"
              >
                ✕
              </button>
            </div>
            <AddUserForm onSubmit={handleAddUser} />
          </div>
        )}

        {/* Users Table */}
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          {users.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-foreground/60">No users added yet. Click "Add User" to get started.</p>
            </div>
          ) : (
            <UsersTable users={users} onDelete={handleDeleteUser} />
          )}
        </div>
      </main>
    </div>
  )
}
