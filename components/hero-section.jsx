'use client'

import React from 'react'
import { Button } from '@/components/ui/button'

export default function HeroSection() {
  return (
    <section className="relative h-[80vh] w-full overflow-hidden bg-[#f0f4f7] md:h-[calc(100vh-80px)]">
      
      {/* Hero Image */}
      <img
        src="/images/new-hero-image.png"
        alt="hero background"
        className="absolute inset-0 h-full w-full object-contain"
      />

      {/* Overlay content - Positioned right on desktop, centered on mobile */}
      <div className="absolute right-80 -top-14 inset-0 flex items-center justify-center md:justify-end md:pr-[15%]">
        <div className="flex max-w-md flex-col items-center px-2 text-center space-y-4">
          
          <p className="text-sm font-medium uppercase tracking-wide text-gray-600">
            Heretit backstiucei biz it Peudinn
          </p>

          <h1 className="font-serif text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
            dles office dis Book<br />llove l6 llich
          </h1>

          <p className="leading-relaxed text-gray-700 text-sm md:text-base">
            UUnformudeed newwwis die intiited linny nuisas Icoomwutte. 
            Jantice co resnouetat s rnumintg gio-wis donecrues cale. 
            Siyponoce sht jauecornaes.
          </p>

          <Button className="rounded-full bg-black px-10 py-6 text-lg text-white hover:bg-gray-800 transition-transform active:scale-95">
            Esponocd a rewe
          </Button>

        </div>
      </div>
    </section>
  )
}