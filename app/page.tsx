'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Phone, MapPin, Clock, Instagram, Facebook, Mail, Sparkles, Droplets, Leaf } from 'lucide-react';

// --- Simple data you can edit anytime ---
type Product = { name: string; price: number; desc: string; tag: string };
type Location = { name: string; address: string; hours: string; pin: string };

const PRODUCTS: Product[] = [
  { name: 'Buko Pandan Cooler', price: 79, desc: 'Fresh coconut strips, pandan jelly, creamy milk base.', tag: 'Bestseller' },
  { name: 'Mango Graham Float Cup', price: 99, desc: 'Ripe mango, graham bits, chilled cream layers.', tag: 'Crowd Favorite' },
  { name: 'Classic Halo-Halo', price: 129, desc: 'All-time Pinoy summer icon with leche flan.', tag: 'Signature' },
  { name: 'Melon Coolers', price: 59, desc: 'Shredded melon, house-made syrup, crushed ice.', tag: 'New' },
  { name: 'Cucumber Lemonade', price: 59, desc: 'Light, crisp, and oh-so-refreshing.', tag: 'Light' },
  { name: 'Iced Ube Latte', price: 109, desc: 'Creamy ube with espresso shot.', tag: 'Limited' },
];

const LOCATIONS: Location[] = [
  { name: 'Main Kiosk — Taytay', address: 'Taytay, Rizal', hours: 'Mon–Sun, 10:00–20:00', pin: 'https://maps.google.com' },
  { name: 'Pop-up — Cainta', address: 'Cainta, Rizal', hours: 'Fri–Sun, 12:00–21:00', pin: 'https://maps.google.com' },
];

export default function Page() {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const tags = ['All', ...Array.from(new Set(PRODUCTS.map((p) => p.tag)))];
  const filtered = selectedTag && selectedTag !== 'All' ? PRODUCTS.filter((p) => p.tag === selectedTag) : PRODUCTS;

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-teal-50 text-zinc-800">

      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 font-bold text-lg md:text-xl">
            <Droplets className="w-5 h-5" />
            Tropicup Refreshments PH
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#menu" className="hover:opacity-80">Menu</a>
            <a href="#about" className="hover:opacity-80">About</a>
            <a href="#locations" className="hover:opacity-80">Locations</a>
            <a href="#contact" className="hover:opacity-80">Contact</a>
          </nav>
          <a href="#order" className="rounded-2xl bg-teal-600 text-white px-4 py-2 text-sm font-medium hover:opacity-90">Order Now</a>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
              Island-fresh <span className="text-teal-600">coolers</span> & creamy treats
            </h1>
            <p className="mt-4 text-lg md:text-xl text-zinc-600 max-w-xl">
              Chill out with fruity coolers, creamy cups, and Filipino favorites made daily.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#menu" className="rounded-2xl bg-teal-600 text-white px-5 py-3 text-sm font-semibold inline-flex items-center gap-2">
                <ShoppingBag className="w-4 h-4" /> Browse Menu
              </a>
              <a href="tel:+639000000000" className="rounded-2xl border px-5 py-3 text-sm font-semibold inline-flex items-center gap-2">
                <Phone className="w-4 h-4" /> Call to Order
              </a>
            </div>
            <div className="mt-6 flex items-center gap-3 text-sm text-zinc-500">
              <Sparkles className="w-4 h-4" /> Fresh • Affordable • Shareable
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="relative">
            <div className="aspect-[4/3] w-full rounded-3xl shadow-xl bg-gradient-to-tr from-teal-200 via-amber-200 to-fuchsia-200 grid place-items-center">
              <div className="text-center p-6">
                <h3 className="font-bold text-2xl">Your Product Photo Here</h3>
                <p className="text-sm text-zinc-600">Replace with a banner image of your best-seller.</p>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 rotate-[-6deg]">
              <Badge>100% Refreshing</Badge>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold">Menu Highlights</h2>
              <p className="text-zinc-600 mt-2">Sip, spoon, and smile — filter by tag to explore.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {tags.map((t) => (
                <button
                  key={t}
                  onClick={() => setSelectedTag(t === 'All' ? null : t)}
                  className={`px-4 py-2 rounded-full border text-sm ${
                    selectedTag === t || (t === 'All' && !selectedTag)
                      ? 'bg-teal-600 text-white border-teal-600'
                      : 'hover:border-teal-400'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, i) => (
              <div key={i} className="rounded-2xl shadow-sm hover:shadow-md transition-shadow border bg-white p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-lg">{item.name}</h3>
                    <p className="text-sm text-zinc-600 mt-1">{item.desc}</p>
                  </div>
                  <span className="text-teal-700 font-semibold whitespace-nowrap">₱{item.price}</span>
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs">
                  <Leaf className="w-4 h-4" /> {item.tag}
                </div>
              </div>
            ))}
          </div>

          <div id="order" className="mt-10 flex flex-col sm:flex-row items-center gap-3">
            <a href="https://tropicuprefreshmentsph.com" className="rounded-2xl bg-teal-600 text-white px-5 py-3 font-semibold">Order via Website</a>
            <a href="https://m.me/tropicuprefreshmentsph" target="_blank" rel="noreferrer" className="rounded-2xl border px-5 py-3 font-semibold">
              Message on Facebook
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold">Made fresh, served with island vibes</h2>
            <p className="mt-4 text-zinc-700">
              Tropicup Refreshments PH crafts chillers and desserts inspired by Filipino favorites—perfect for schools,
              offices, and weekend markets. We prioritize fresh ingredients and friendly service.
            </p>
            <ul className="mt-4 space-y-2 text-zinc-700 list-disc list-inside">
              <li>Bulk/party orders available (lead time: 24–48 hours)</li>
              <li>Custom flavors for events and pop-ups</li>
              <li>Affordable combos for barkada sharing</li>
            </ul>
          </div>
          <div className="rounded-3xl shadow-xl bg-amber-100 aspect-[4/3] grid place-items-center">
            <div className="text-center p-6">
              <h3 className="font-bold text-2xl">Story/Owner Photo</h3>
              <p className="text-sm text-zinc-600">Swap this block with your brand story and a real photo.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section id="locations" className="py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold">Find us</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {LOCATIONS.map((loc, i) => (
              <div key={i} className="rounded-2xl border bg-white p-5">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <h3 className="font-bold text-lg flex items-center gap-2"><MapPin className="w-4 h-4" /> {loc.name}</h3>
                    <p className="text-sm text-zinc-600 mt-1">{loc.address}</p>
                    <p className="text-sm text-zinc-600 mt-1 flex items-center gap-2"><Clock className="w-4 h-4" /> {loc.hours}</p>
                  </div>
                  <a href={loc.pin} target="_blank" rel="noreferrer" className="rounded-xl border px-4 py-2 text-sm">Open Map</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold">Contact & Catering</h2>
          <p className="mt-2 text-zinc-700">For bulk orders, partnerships, or franchise inquiries—drop us a line.</p>
          <div className="mt-6 grid gap-4">
            <div className="flex items-center gap-3 text-zinc-700"><Phone className="w-4 h-4" /> +63 900 000 0000</div>
            <div className="flex items-center gap-3 text-zinc-700"><Mail className="w-4 h-4" /> hello@tropicuprefreshmentsph.com</div>
            <div className="flex items-center gap-3 text-zinc-700"><Facebook className="w-4 h-4" /> facebook.com/tropicuprefreshmentsph</div>
            <div className="flex items-center gap-3 text-zinc-700"><Instagram className="w-4 h-4" /> @tropicuprefreshmentsph</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm">© {new Date().getFullYear()} Tropicup Refreshments PH. All rights reserved.</p>
          <div className="flex items-center gap-4 text-sm">
            <a className="hover:opacity-80" href="#privacy">Privacy</a>
            <a className="hover:opacity-80" href="#terms">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 bg-white/90 border rounded-full px-4 py-2 shadow-sm">
      <Sparkles className="w-4 h-4" />
      <span className="text-sm font-medium">{children}</span>
    </div>
  );
}
