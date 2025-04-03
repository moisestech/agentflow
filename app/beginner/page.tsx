import { Header } from "@/src/components/layout/Header"
import { Footer } from "@/components/footer"
import BeginnerPage from "@/src/pages/BeginnerPage"

export default function Beginner() {
  return (
    <main className="min-h-screen">
      <Header />
      <BeginnerPage />
      <Footer />
    </main>
  )
}

