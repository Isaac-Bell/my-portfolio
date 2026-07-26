import '@fortawesome/fontawesome-free/css/all.min.css'
import Head from 'next/head'
import { motion, useReducedMotion } from 'framer-motion'

import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import AboutMe from '../components/AboutMe'
import Projects from '../components/Projects'
import Skills from '../components/Skills'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import CareerJourneyTimeline from '@/components/CareerJourneyTimeline'

export default function Home() {
  const prefersReducedMotion = useReducedMotion()
  const reveal = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.55, ease: 'easeOut' },
    },
  }

  return (
    <>
      <Head>
        <title>Isaac Moses Bell | Full-Stack Developer &amp; Product Builder</title>
        <meta
          name="description"
          content="Product-minded full-stack developer building practical software with React, TypeScript, Node.js and PostgreSQL, backed by 10+ years of construction project delivery."
        />
        <meta name="theme-color" content="#0b0f12" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta
          property="og:title"
          content="Isaac Moses Bell | Full-Stack Developer & Product Builder"
        />
        <meta
          property="og:description"
          content="I build practical software for complex, real-world systems."
        />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/isaac.jpg" />
      </Head>

      <div className="site-shell">
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">
          <HeroSection />
          {[AboutMe, Projects, Skills, CareerJourneyTimeline, Contact].map(
            (Section, index) => (
              <motion.div
                key={Section.name}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: index === 3 ? 0.05 : 0.12 }}
              >
                <Section />
              </motion.div>
            )
          )}
        </main>
        <Footer />
      </div>
    </>
  )
}
