import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowRight, CheckCircle2, Star, MapPin, Phone, Clock, Home, PenTool, Layout, Wrench } from 'lucide-react';
import Image from 'next/image';

export default function Page() {
  return (
    <div className="min-h-screen bg-neutral-950">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-28 pb-12 lg:pt-36 lg:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-neutral-950">
        <div className="bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden relative p-8 lg:p-16 flex flex-col justify-end min-h-[60vh]">
          <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80')"}}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/40 to-transparent"></div>
          
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span className="text-xs font-bold uppercase tracking-widest text-orange-500">General Contractor</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tighter leading-none mb-6">
              BUILDING EXCELLENCE,<br />
              <span className="text-neutral-500">RESTORING DREAMS.</span>
            </h1>
            <p className="text-neutral-400 text-lg max-w-2xl mb-8">
              DMAX Construction specializes in high-end ADUs, full home remodels, and luxury renovations. With exceptional craftsmanship and a commitment to quality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="inline-flex justify-center items-center gap-2 bg-white text-black px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wide hover:bg-neutral-200 transition-colors">
                Get a Free Estimate
                <ArrowRight className="h-5 w-5" />
              </a>
              <a href="#gallery" className="inline-flex justify-center items-center gap-2 bg-neutral-800 text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wide hover:bg-neutral-700 transition-colors">
                View Our Work
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-12 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-black text-white tracking-tighter uppercase mb-2">Our Expertise</h2>
            <p className="text-sm text-neutral-400">
              From minor renovations to full-scale custom builds, our team delivers superior results tailored to your vision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: Home,
                title: 'ADU Construction',
                desc: 'Maximize your property value with our custom Accessory Dwelling Units, perfectly integrated with your existing home.'
              },
              {
                icon: Layout,
                title: 'Full Home Remodels',
                desc: 'Transform your entire living space with our comprehensive, start-to-finish home remodeling services.'
              },
              {
                icon: PenTool,
                title: 'Kitchen Remodeling',
                desc: 'Custom cabinetry, modern islands, and luxury finishes to create the heart of your dream home.'
              },
              {
                icon: Wrench,
                title: 'Bathroom Renovations',
                desc: 'Spa-like master baths, elegant tile work, and modern fixtures for the ultimate retreat.'
              }
            ].map((service, idx) => (
              <div key={idx} className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 flex flex-col hover:bg-neutral-800/80 transition-colors">
                <div className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center mb-6 text-orange-500">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed flex-1">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-12 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-black text-white tracking-tighter uppercase mb-2">Recent Projects</h2>
            <p className="text-sm text-neutral-400">
              Browse through our portfolio of completed kitchens, bathrooms, and exterior transformations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              'https://images.unsplash.com/photo-1556910103-1c02745a872f?auto=format&fit=crop&q=80',
              'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80',
              'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80',
              'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&q=80',
              'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80',
              'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&q=80',
            ].map((src, idx) => (
              <div key={idx} className="relative h-72 sm:h-80 bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden group">
                <Image 
                  src={src} 
                  alt="DMAX Construction Project"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-neutral-950/20 group-hover:bg-neutral-950/0 transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-12 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-8 flex flex-col justify-center">
              <span className="text-[10px] font-bold uppercase tracking-widest text-orange-500 mb-2 block">Reputation</span>
              <h2 className="text-4xl font-black tracking-tighter text-white mb-6 uppercase">Unmatched<br/>Quality</h2>
              <div className="flex items-center gap-6">
                <div>
                  <div className="text-5xl font-bold text-white mb-1">5.0</div>
                  <div className="flex text-orange-400 text-sm mb-1">
                    <Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" />
                  </div>
                  <div className="text-[10px] text-neutral-500 uppercase font-bold tracking-tighter">Verified Reviews</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 bg-neutral-900 border border-neutral-800 rounded-3xl p-8 flex flex-col justify-center">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-orange-400 fill-orange-400" />
                  ))}
                </div>
                <blockquote className="text-xl lg:text-2xl text-neutral-300 font-medium leading-relaxed mb-6 italic">
                  "I was super hesitant given some of the stories I've heard about contractors , but I've got to hand it to Dmax C - they did a solid job with the ADU for my folks and the remodel of our main house. It's actually better than I expected."
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 bg-neutral-800 rounded-full flex items-center justify-center font-bold text-sm text-neutral-300 border border-neutral-700">
                    JS
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm">James Sheppard</div>
                    <div className="text-[10px] text-neutral-500 uppercase font-bold tracking-widest">Local Guide</div>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-12 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-black text-white tracking-tighter uppercase mb-2">Frequently Asked Questions</h2>
            <p className="text-sm text-neutral-400">
              Everything you need to know about starting your next construction project with us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-8 bg-neutral-900 border border-neutral-800 rounded-3xl p-8 flex flex-col justify-center hover:bg-neutral-800/50 transition-colors">
              <span className="text-[10px] font-bold uppercase tracking-widest text-orange-500 mb-2 block">ADU Construction</span>
              <h3 className="text-xl font-bold text-white mb-3">How long does an ADU project typically take?</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                A standard Accessory Dwelling Unit (ADU) project timeline can range from 3 to 6 months. This includes the design phase, permitting, and construction. We handle everything from the ground up to ensure a smooth and efficient build, keeping you informed at every step.
              </p>
            </div>

            <div className="md:col-span-4 bg-neutral-900 border border-neutral-800 rounded-3xl p-8 flex flex-col justify-center hover:bg-neutral-800/50 transition-colors">
              <span className="text-[10px] font-bold uppercase tracking-widest text-orange-500 mb-2 block">Permits</span>
              <h3 className="text-xl font-bold text-white mb-3">Do you handle building permits?</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Yes, our team manages the entire permit process with the city of San Dimas and surrounding areas to ensure full compliance.
              </p>
            </div>

            <div className="md:col-span-5 bg-neutral-900 border border-neutral-800 rounded-3xl p-8 flex flex-col justify-center hover:bg-neutral-800/50 transition-colors">
              <span className="text-[10px] font-bold uppercase tracking-widest text-orange-500 mb-2 block">Estimates</span>
              <h3 className="text-xl font-bold text-white mb-3">Are project estimates free?</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                We provide comprehensive, free initial consultations and estimates for all potential remodel and ADU projects.
              </p>
            </div>

            <div className="md:col-span-7 bg-neutral-900 border border-neutral-800 rounded-3xl p-8 flex flex-col justify-center hover:bg-neutral-800/50 transition-colors">
              <span className="text-[10px] font-bold uppercase tracking-widest text-orange-500 mb-2 block">Remodeling</span>
              <h3 className="text-xl font-bold text-white mb-3">Can I live in my home during a full remodel?</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                It depends on the scope of the project. For kitchen and bathroom updates, we can often work around your living arrangements. For structural renovations, we may advise temporary relocation for your safety and comfort.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 bg-neutral-950 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-8 flex-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-4 block">Location & Contact</span>
                <p className="text-sm text-neutral-300 mb-6 leading-relaxed">621 N Monte Vista Ave,<br/>San Dimas, CA 91773</p>
                <div className="text-3xl font-black text-white tracking-tighter mb-8">+1 626 252 4768</div>
                
                <div className="flex gap-2">
                  <div className="flex-1 bg-neutral-800 rounded-xl py-3 text-center text-xs font-bold text-neutral-400 cursor-pointer hover:bg-neutral-700 transition-colors">DIRECTIONS</div>
                  <div className="flex-1 bg-neutral-800 rounded-xl py-3 text-center text-xs font-bold text-neutral-400 cursor-pointer hover:bg-neutral-700 transition-colors">SAVE</div>
                </div>
              </div>

              <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-8 flex justify-between items-center">
                <div>
                  <div className="text-[10px] font-bold text-neutral-500 uppercase mb-1">Current Status</div>
                  <div className="text-lg font-black text-emerald-500 tracking-tighter">OPEN NOW</div>
                  <div className="text-[10px] text-neutral-500 mt-1">Closes 5:00 PM</div>
                </div>
                <div className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center text-orange-500">
                  <Clock className="w-6 h-6" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-orange-600 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-center">
              <div className="relative z-10">
                <span className="text-[10px] font-bold uppercase tracking-widest text-orange-200 mb-2 block">Project Estimate</span>
                <h4 className="text-3xl font-black text-white mb-6 tracking-tighter uppercase">Start your renovation</h4>
                <form className="space-y-3" action="#" method="POST">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input type="text" className="w-full bg-white/10 rounded-xl p-4 text-white text-sm border border-white/20 placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all" placeholder="First Name" />
                    <input type="text" className="w-full bg-white/10 rounded-xl p-4 text-white text-sm border border-white/20 placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all" placeholder="Last Name" />
                  </div>
                  <input type="email" className="w-full bg-white/10 rounded-xl p-4 text-white text-sm border border-white/20 placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all" placeholder="Email Address" />
                  <input type="tel" className="w-full bg-white/10 rounded-xl p-4 text-white text-sm border border-white/20 placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all" placeholder="Phone Number" />
                  <textarea rows={3} className="w-full bg-white/10 rounded-xl p-4 text-white text-sm border border-white/20 placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all resize-none" placeholder="Project Details..."></textarea>
                  <button type="submit" className="w-full bg-black text-white text-sm font-bold py-4 rounded-xl text-center uppercase tracking-wider hover:bg-neutral-900 transition-colors mt-2">
                    Request Call Back
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
