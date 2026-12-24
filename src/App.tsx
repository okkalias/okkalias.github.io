import { MotionConfig } from 'framer-motion'
import { useState } from 'react'
import { Activities } from './components/Activities'
import { Approach } from './components/Approach'
import { AreaDrawer } from './components/AreaDrawer'
import { Contact } from './components/Contact'
import { Hero } from './components/Hero'
import { Intro } from './components/Intro'
import { Location } from './components/Location'
import { Manifesto } from './components/Manifesto'
import { Navbar } from './components/Navbar'
import type { Area } from './data/areas'
import { useSmoothScroll } from './scroll'

export default function App() {
  useSmoothScroll()
  const [area, setArea] = useState<Area | null>(null)

  return (
    <MotionConfig reducedMotion="user">
      <Intro />
      <Navbar />
      <main>
        <Hero />
        <Manifesto />
        <Activities onOpen={setArea} />
        <Approach />
        <Location />
        <Contact />
      </main>
      <AreaDrawer area={area} onClose={() => setArea(null)} />
    </MotionConfig>
  )
}
