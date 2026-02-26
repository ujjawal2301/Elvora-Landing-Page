'use client'

import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { ChevronRight } from 'lucide-react'

export default function FeatureSection({
  imageSrc = "/images/Chair.png",
  imageAlt = "Chair",
  heading,
  subheading,
  description,
  reverse = false,
}) {
  return (
    <section className="bg-gray-200 py-8 md:py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 items-start">

          {/* Image */}
          <div className={`flex justify-center ${reverse ? 'md:order-2' : 'md:order-1'} border-2 border-red-400`}>
            <div className="relative h-100 w-100 rounded-xl overflow-hidden shadow-lg bg-white border border-gray-100">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                className="object-fill"
              />
            </div>
          </div>

          {/* Content */}
          <div className={`bg-white flex flex-col justify-center p-16 h-full space-y-4 ${reverse ? 'md:order-1' : 'md:order-2'} border-2 border-blue-400`}>

            {subheading && (
              <p className="text-sm text-gray-500 uppercase tracking-wide">
                {subheading}
              </p>
            )}

            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1E4147] leading-tight max-w-full">
              {heading}
            </h2>

            <p className="text-gray-600 leading-relaxed max-w-full">
              {description}
            </p>

            <div className="flex items-center gap-6 pt-4">
              <Button className="bg-gray-900 text-white hover:bg-gray-800 rounded-full px-8 py-3">
                Ileor Bas
              </Button>

              <button className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition font-medium">
                <span>Elluedooris</span>
                <ChevronRight size={18} />
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}