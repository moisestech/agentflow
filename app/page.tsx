import { Header } from "@/src/components/layout/Header"
import { Footer } from "@/components/footer"
import HomePage from "@/src/pages/HomePage"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HomePage />
      <Footer />
    </main>
  )
}

