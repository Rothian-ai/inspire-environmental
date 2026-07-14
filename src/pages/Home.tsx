import { Hero } from '../components/home/Hero'
import { WhatWeDo } from '../components/home/WhatWeDo'
import { ExpertiseList } from '../components/home/ExpertiseList'
import { DiversityBand } from '../components/home/DiversityBand'
import { Sectors } from '../components/home/Sectors'
import { Clients } from '../components/home/Clients'
import { FeaturedServices } from '../components/home/FeaturedServices'
import { FeaturedProjects } from '../components/home/FeaturedProjects'
import { SafetyBand } from '../components/home/SafetyBand'
import { Testimonial } from '../components/home/Testimonial'
import { VenterraBand } from '../components/home/VenterraBand'
import { ResourceLibrary } from '../components/home/ResourceLibrary'
import { SocialBand } from '../components/home/SocialBand'
import { CtaBanner } from '../components/sections/CtaBanner'

export default function Home() {
  return (
    <>
      <Hero />
      <WhatWeDo />
      <ExpertiseList />
      <DiversityBand />
      <Sectors />
      <Clients />
      <CtaBanner />
      <FeaturedServices />
      <FeaturedProjects />
      <SafetyBand />
      <Testimonial />
      <VenterraBand />
      <ResourceLibrary />
      <SocialBand />
    </>
  )
}
