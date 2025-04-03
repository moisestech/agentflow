import { Header } from "@/src/components/layout/Header"
import { Footer } from "@/components/footer"
import EnterprisePage from "@/src/pages/EnterprisePage"

export default function Enterprise() {
  return (
    <main className="min-h-screen">
      <Header />
      <EnterprisePage />
      <Footer />
    </main>
  )
}

