import { Header } from "@/src/components/layout/Header"
import { Footer } from "@/components/footer"
import AboutPage from "@/src/pages/AboutPage"

export default function About() {
  return (
    <main className="min-h-screen">
      <Header />
      <AboutPage />
      <Footer />
    </main>
  )
}

