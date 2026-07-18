import { Hammer } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400 py-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-2">
            <div className="bg-orange-500 p-2 rounded-xl">
              <Hammer className="h-5 w-5 text-white" />
            </div>
            <span className="font-sans font-black text-lg tracking-tighter text-white uppercase">
              DMAX Construction
            </span>
          </div>

          <div className="flex gap-6 text-xs font-bold uppercase tracking-widest">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#gallery" className="hover:text-white transition-colors">Gallery</a>
            <a href="#reviews" className="hover:text-white transition-colors">Reviews</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          
        </div>
        
        <div className="mt-8 pt-8 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase font-bold tracking-widest text-neutral-600">
          <p>&copy; {new Date().getFullYear()} DMAX Construction. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-4">
            <span>License & Insured</span>
            <span>•</span>
            <span>San Dimas, CA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
