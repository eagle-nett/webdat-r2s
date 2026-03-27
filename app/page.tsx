import Header from './components/Header'
import Hero from './components/Hero'

export default function HomePage() {
  return (
    <main className="page-shell">
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="bg-grid" />
      <Header />
      <Hero />
    </main>
  )
}