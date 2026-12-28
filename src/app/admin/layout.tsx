import type { Metadata } from "next"
import type { ReactNode } from "react"
import { AdminShell } from "../../../components/admin/admin-shell"
import { archivo, lora } from "../../../components/fonts"
import "../../../components/admin/admin.css"

export const metadata: Metadata = { title: "Admin | ILTIZAAM" }

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div id="admin" className={`admin ${archivo.variable} ${lora.variable}`}>
      <AdminShell>{children}</AdminShell>
    </div>
  )
}
