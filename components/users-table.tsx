"use client"

import type { User } from "@/types/user"
import { Trash2 } from "lucide-react"

interface UsersTableProps {
  users: User[]
  onDelete: (id: string) => void
}

export default function UsersTable({ users, onDelete }: UsersTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-secondary/50 border-b border-border">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">First Name</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Last Name</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Email</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Phone</th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-secondary/30 transition-colors">
              <td className="px-6 py-4 text-sm text-foreground">{user.firstName}</td>
              <td className="px-6 py-4 text-sm text-foreground">{user.lastName}</td>
              <td className="px-6 py-4 text-sm text-foreground">{user.email}</td>
              <td className="px-6 py-4 text-sm text-foreground">{user.phone}</td>
              <td className="px-6 py-4 text-sm">
                <button
                  onClick={() => onDelete(user.id)}
                  className="inline-flex items-center gap-2 px-3 py-1 text-destructive hover:bg-destructive/10 rounded transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
