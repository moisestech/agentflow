import { Header } from "@/src/components/layout/Header"
import { Footer } from "@/components/footer"
import WorkshopsQuickPage from "@/src/pages/WorkshopsQuickPage"

export default function WorkshopsQuick() {
  return (
    <main className="min-h-screen">
      <Header />
      <WorkshopsQuickPage />
      <Footer />
    </main>
  )
}

