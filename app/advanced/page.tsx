import { Header } from "@/src/components/layout/Header"
import { Footer } from "@/components/footer"
import AdvancedPage from "@/src/pages/AdvancedPage"

export default function Advanced() {
  return (
    <main className="min-h-screen">
      <Header />
      <AdvancedPage />
      <Footer />
    </main>
  )
}

