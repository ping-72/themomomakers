import React from 'react'
import { LanguageProvider } from './context/LanguageContext'
import Navbar       from './components/Navbar'
import Hero         from './components/Hero'
import Products     from './components/Products'
import OwnerSection from './components/OwnerSection'
import Features     from './components/Features'
import Location     from './components/Location'
import Footer       from './components/Footer'

export default function App() {
  return (
    <LanguageProvider>
      <Navbar />
      <main>
        <Hero />
        <Products />
        <OwnerSection />
        <Features />
        <Location />
      </main>
      <Footer />
    </LanguageProvider>
  )
}
