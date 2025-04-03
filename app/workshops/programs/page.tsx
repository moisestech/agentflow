import { Header } from "@/src/components/layout/Header"
import { Footer } from "@/components/footer"
import WorkshopsProgramsPage from "@/src/pages/WorkshopsProgramsPage"

export default function WorkshopsPrograms() {
  return (
    <main className="min-h-screen">
      <Header />
      <WorkshopsProgramsPage />
      <Footer />
    </main>
  )
}

