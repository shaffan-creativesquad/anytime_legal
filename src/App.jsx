import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './components/sections/Hero'
import Features from './components/sections/Features'
import Services from './components/sections/Services'
import Stats from './components/sections/Stats'
import About from './components/sections/About'
import Contact from './components/sections/Contact'
import TermsAndConditions from './components/sections/TermsAndConditions'
import PrivacyPolicy from './components/sections/PrivacyPolicy'
import Blogs from './components/pages/Blogs'
import FirstPost from './components/pages/posts/FirstPost'
import SecondPost from './components/pages/posts/SecondPost'
import ThirdPost from './components/pages/posts/ThirdPost'
import FourthPost from './components/pages/posts/FourthPost'
import LandlordTenantDisputes from './components/pages/LandlordTenantDisputes'
import SmallClaimsCourt from './components/pages/SmallClaimsCourt'
import TrafficTicketDefence from './components/pages/TrafficTicketDefence'
import PublicNotaryServices from './components/pages/PublicNotaryServices'
import FifthPost from './components/pages/posts/FifthPost'
import SixthPost from './components/pages/posts/SixthPost'
import SeventhPost from './components/pages/posts/SeventhPost'
import TenthPost from './components/pages/posts/TenthPost'
import EleventhPost from './components/pages/posts/EleventhPost'
import TwelfthPost from './components/pages/posts/TwelfthPost'
import ThirteenthPost from './components/pages/posts/ThirteenthPost'
import FourteenthPost from './components/pages/posts/FourteenthPost'

const BASE_URL = 'https://anytimelegalservices.ca'

const CanonicalTag = () => {
  const { pathname } = useLocation()
  return (
    <Helmet>
      <link rel="canonical" href={`${BASE_URL}${pathname}`} />
    </Helmet>
  )
}

const HomePage = () => (
  <main>
    <Helmet>
      <title>Anytime Legal Services | Licensed Paralegal Firm in Ontario</title>
      <meta name="description" content="Licensed paralegal services across Ontario — landlord & tenant, small claims, traffic tickets and notary. Book a free consultation today." />
    </Helmet>
    <Hero />
    <Features />
    <Services />
    <Stats />
    <About />
    <Contact />
  </main>
)

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <CanonicalTag />
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />

          <Route path="/blogs" element={<Blogs />} />
          <Route path="/when-should-you-hire-a-paralegal-for-a-landlord-and-tenant-dispute-in-ontario" element={<FirstPost />} />
          <Route path="/how-can-a-paralegal-help-with-landlord-and-tenant-issues-in-toronto" element={<SecondPost />} />
          <Route path="/what-does-a-licensed-paralegal-do-for-landlord-and-tenant-disputes" element={<ThirdPost />} />
          <Route path="/whats-the-process-for-disputing-a-traffic-ticket-in-ontario" element={<FourthPost />} />
          <Route path="/small-claims-court-paralegal-and-traffic-ticket-paralegal-when-do-you-need-representation" element={<FifthPost />} />
          <Route path="/need-public-notary-services-or-an-affordable-paralegal-in-toronto" element={<SixthPost />} />
          <Route path="/what-can-a-paralegal-handle-for-you-in-toronto-and-brampton" element={<SeventhPost />} />
          <Route path="/do-you-need-a-notary-a-paralegal-or-both" element={<TenthPost />} />
          <Route path="/what-should-you-expect-from-a-free-paralegal-consultation" element={<EleventhPost />} />
          <Route path="/what-can-a-licensed-paralegal-help-you-with-in-ontario" element={<TwelfthPost />} />
<Route path="/how-do-you-choose-the-right-paralegal-in-ontario" element={<ThirteenthPost />} />
<Route path="/what-should-you-bring-to-your-first-paralegal-appointment" element={<FourteenthPost />} />

          <Route path="/landlord-tenant-disputes" element={<LandlordTenantDisputes />} />
          <Route path="/small-claims-court" element={<SmallClaimsCourt />} />
          <Route path="/traffic-ticket-defence" element={<TrafficTicketDefence />} />
          <Route path="/public-notary-services" element={<PublicNotaryServices />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
