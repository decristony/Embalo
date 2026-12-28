import type { Metadata } from "next"
import { PageHead } from "@/components/boutique/page-head"
import { RegisterForm } from "@/components/account/forms"

export const metadata: Metadata = { title: "Criar conta", robots: { index: false } }

export default function RegisterPage() {
  return (
    <div className="sf-container max-w-2xl py-14">
      <PageHead><h1 className="sf-display mb-8 text-4xl">Criar conta</h1></PageHead>
      <div className="bt-plate"><RegisterForm /></div>
    </div>
  )
}
