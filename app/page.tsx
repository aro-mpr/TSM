import Hero from '@/components/Hero'
import SplineSection from '@/components/SplineSection'
import ContactForm from '@/components/ContactForm'

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <SplineSection />
      <ContactForm />
    </main>
  )
}
