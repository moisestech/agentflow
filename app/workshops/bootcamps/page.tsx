import { Header } from "@/src/components/layout/Header"
import { Footer } from "@/components/footer"
import WorkshopsBootcampsPage from "@/src/pages/WorkshopsBootcampsPage"

export default function WorkshopsBootcamps() {
  return (
    <main className="min-h-screen">
      <Header />
      <WorkshopsBootcampsPage />
      <Footer />
    </main>
  )
}

