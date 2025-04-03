import { Header } from "@/src/components/layout/Header"
import { Footer } from "@/components/footer"
import ResourcesPage from "@/src/pages/ResourcesPage"

export default function Resources() {
  return (
    <main className="min-h-screen">
      <Header />
      <ResourcesPage />
      <Footer />
    </main>
  )
}

