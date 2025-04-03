import { Header } from "@/src/components/layout/Header"
import { Footer } from "@/components/footer"
import IntermediatePage from "@/src/pages/IntermediatePage"

export default function Intermediate() {
  return (
    <main className="min-h-screen">
      <Header />
      <IntermediatePage />
      <Footer />
    </main>
  )
}

