'use client'

import React from 'react'
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-3xl font-serif font-semibold text-gray-900">
              We to yertusch digelices
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Befelifentis meareneicones in niccetfes dulinuefices iil! Joberndise-lieus imil.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900">Colonals</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  Service About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  Lamanis
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  Illousia
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  Prosenieth
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  Homege
                </a>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900">Eropasies</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  +Minoursalrhocia Maselects EHL
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  +Communiercerdeacsioteg:ls
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  Ik.icomeitslourelioriesstis les
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gray-900 transition-colors">
                  Anotoi prosompegemet selet risistennonet
                </a>
              </li>
            </ul>
          </div>

          {/* CTA and Contact */}
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Coselsa Insctac</h4>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Labores naitunoniceng imming rimiessio-farcennorr promins.
              </p>
              <Button className="w-full bg-gray-900 text-white hover:bg-gray-800 rounded-full py-3">
                Canservimned ne
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom divider */}
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Left info */}
          <p className="text-xs text-gray-500">
            Kenaroni • 📍 Grand de holdseceg resitring tauulueliess Auddisaliusartsedif A Sonsua
          </p>

          {/* Social icons */}
          <div className="flex gap-4">
            <a
              href="#"
              className="text-gray-400 hover:text-gray-900 transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-gray-900 transition-colors"
              aria-label="Twitter"
            >
              <Twitter size={18} />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-gray-900 transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-gray-900 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}