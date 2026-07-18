'use client';

import Link from 'next/link';
import { Hammer, Menu } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-neutral-950/95 backdrop-blur-sm z-50 shadow-sm border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <div className="bg-orange-500 p-2 rounded-xl">
              <Hammer className="h-6 w-6 text-white" />
            </div>
            <span className="font-sans font-black text-xl tracking-tighter text-white uppercase">
              DMAX Construction
            </span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <Link href="#services" className="text-neutral-400 hover:text-white font-bold text-sm uppercase tracking-widest transition-colors">Services</Link>
            <Link href="#gallery" className="text-neutral-400 hover:text-white font-bold text-sm uppercase tracking-widest transition-colors">Gallery</Link>
            <Link href="#reviews" className="text-neutral-400 hover:text-white font-bold text-sm uppercase tracking-widest transition-colors">Reviews</Link>
            <Link href="#contact" className="text-neutral-400 hover:text-white font-bold text-sm uppercase tracking-widest transition-colors">Contact</Link>
          </div>

          <div className="hidden md:flex">
            <a 
              href="tel:+16262524768" 
              className="bg-white hover:bg-neutral-200 text-black px-6 py-2.5 rounded-full font-bold uppercase tracking-wide text-sm transition-colors"
            >
              (626) 252-4768
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-neutral-400 hover:text-white focus:outline-none"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-neutral-900 border-t border-neutral-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="#services" className="block px-3 py-2 text-neutral-400 hover:text-white font-bold text-sm uppercase tracking-widest transition-colors" onClick={() => setIsOpen(false)}>Services</Link>
            <Link href="#gallery" className="block px-3 py-2 text-neutral-400 hover:text-white font-bold text-sm uppercase tracking-widest transition-colors" onClick={() => setIsOpen(false)}>Gallery</Link>
            <Link href="#reviews" className="block px-3 py-2 text-neutral-400 hover:text-white font-bold text-sm uppercase tracking-widest transition-colors" onClick={() => setIsOpen(false)}>Reviews</Link>
            <Link href="#contact" className="block px-3 py-2 text-neutral-400 hover:text-white font-bold text-sm uppercase tracking-widest transition-colors" onClick={() => setIsOpen(false)}>Contact</Link>
            <a href="tel:+16262524768" className="block px-3 py-2 text-white font-black text-sm tracking-wide" onClick={() => setIsOpen(false)}>(626) 252-4768</a>
          </div>
        </div>
      )}
    </nav>
  );
}
