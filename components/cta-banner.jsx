'use client'

import React from 'react'
import { Button } from '@/components/ui/button'

export default function CtaBanner() {
  return (
    <section className="relative h-[80vh] w-full overflow-hidden bg-[#f0f4f7] py-20 md:h-[calc(100vh-80px)] md:py-28">
      {/* Hero Image */}
      <img
        src="/images/Banner.png"
        alt="hero"
        className="absolute inset-0 h-full w-full object-cover"
      />
      
      {/* Overlay for readability if needed */}
      <div className="absolute inset-0 bg-black/20" />

      <div className="relative mx-auto max-w-7xl px-4 h-full flex items-center justify-center">
        <div className="flex flex-col items-center space-y-8 text-center">
          
          {/* Decorative left objects (Desktop) */}
          <div className="absolute left-0 top-1/2 hidden -translate-y-1/2 space-y-4 md:block">

          </div>

          {/* Center Content */}
          <div className="max-w-2xl space-y-6">
            <h2 className="text-balance font-serif text-3xl font-bold leading-tight text-white md:text-5xl">
              Pravijoc, [ironaliis]<br />
              tides jirs Lusnor oesuatez<br />
              ectetive ioathar/llis,<br />
              weill aneltienifce lore ros
            </h2>
          </div>

          <Button className="rounded-full bg-white px-8 py-3 font-medium text-gray-900 hover:bg-gray-100">
            Neges volounne
          </Button>

          {/* Decorative right objects (Desktop) */}
          <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 flex-col items-end space-y-4 md:flex">
          
          </div>
        </div>
      </div>
    </section>
  )
}