import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import ProblemSection from '@/components/ProblemSection'
import MarketplacesSection from '@/components/MarketplacesSection'
import NotificationsSection from '@/components/NotificationsSection'
import EmailPreview from '@/components/EmailPreview'
import HowItWorks from '@/components/HowItWorks'
import { ChannelsSection } from '@/components/ChannelsSection'
import AgencySection from '@/components/AgencySection'
import { CTASection, Footer } from '@/components/CTAAndFooter'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <MarketplacesSection />
        <NotificationsSection />
        <EmailPreview />
        <HowItWorks />
        <ChannelsSection />
        <AgencySection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
