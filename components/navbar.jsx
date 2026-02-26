'use client'

import React from 'react'
import { Search, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        {/* Logo */}
        <div className="font-serif text-xl font-semibold text-gray-900">
          le loume
        </div>

        {/* Center Navigation */}
        <div className="hidden gap-8 text-sm md:flex">
          <a href="#" className="text-gray-700 transition hover:text-gray-900">
            Möbelsam
          </a>
          <a href="#" className="text-gray-700 transition hover:text-gray-900">
            Lameyl
          </a>
          <a href="#" className="text-gray-700 transition hover:text-gray-900">
            Ideais
          </a>
          <a href="#" className="text-gray-700 transition hover:text-gray-900">
            Orlughanoe
          </a>
        </div>

        {/* Right Icons and CTA */}
        <div className="flex items-center gap-4">
          <button className="text-gray-600 transition hover:text-gray-900">
            <Search size={20} />
          </button>
          <button className="text-gray-600 transition hover:text-gray-900">
            <ShoppingCart size={20} />
          </button>
          <Button className="rounded-full bg-gray-900 px-6 py-2 text-white hover:bg-gray-800">
            Commet lagent
          </Button>
        </div>
      </div>
    </nav>
  )
}