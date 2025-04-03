import { Header } from "@/src/components/layout/Header"
import { Footer } from "@/components/footer"
import CommunityPage from "@/src/pages/CommunityPage"

export default function Community() {
  return (
    <main className="min-h-screen">
      <Header />
      <CommunityPage />
      <Footer />
    </main>
  )
}

