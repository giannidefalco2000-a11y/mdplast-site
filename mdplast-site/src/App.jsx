import React, { useState } from 'react'

function App() {
  const [open, setOpen] = useState(false)
  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Azienda', href: '#azienda' },
    { name: 'Prodotti', href: '#prodotti' },
    { name: 'Servizi', href: '#servizi' },
    { name: 'Qualità & Ambiente', href: '#qualita' },
    { name: 'Storia', href: '#storia' },
    { name: 'News', href: '#news' },
    { name: 'Contatti', href: '#contatti' },
  ]

  return (
    <div className="font-sans text-gray-800">
      <nav className="bg-black text-white fixed top-0 w-full z-50 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
          <h1 className="text-xl font-bold">MD PLAST</h1>
          <div className="hidden md:flex gap-6">
            {navItems.map((item) => (
              <a key={item.name} href={item.href} className="hover:text-red-500">
                {item.name}
              </a>
            ))}
          </div>
          <button
            className="md:hidden text-white"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>
        {open && (
          <div className="md:hidden bg-black flex flex-col gap-4 px-4 pb-4">
            {navItems.map((item) => (
              <a key={item.name} href={item.href} className="hover:text-red-500">
                {item.name}
              </a>
            ))}
          </div>
        )}
      </nav>

      <section id="home" className="h-screen flex items-center justify-center bg-black text-white text-center px-6">
        <div>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">Innovazione nei Masterbatch</h2>
          <p className="text-lg md:text-xl mb-6 max-w-2xl mx-auto">
            Produciamo masterbatch, additivi e BIOcompound per il settore delle materie plastiche, con qualità certificata e attenzione all’ambiente.
          </p>
          <a href="#contatti" className="bg-red-600 text-white rounded-2xl px-6 py-3 text-lg hover:bg-red-700">
            Contattaci
          </a>
        </div>
      </section>

      <section id="azienda" className="py-20 bg-gray-100 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Chi Siamo</h3>
          <p>
            MD PLAST S.p.A. è un’azienda italiana che produce masterbatch, additivi e BIOcompound con diverse resine carrier e granulometrie. I nostri prodotti rispondono a esigenze applicative diversificate e sono adatti alla pigmentazione di tutti i materiali termoplastici e ai principali sistemi di lavorazione.
          </p>
        </div>
      </section>

      <section id="prodotti" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">Prodotti</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[{ title: 'Masterbatch Colorati', desc: 'Ampia gamma di colori per ogni applicazione.' }, { title: 'Masterbatch Nero', desc: 'Soluzioni ad alte prestazioni per film e stampaggi.' }, { title: 'Additivi', desc: 'Anti-UV, stabilizzanti, lubrificanti e altro.' }, { title: 'BIOcompound', desc: 'Prodotti biodegradabili certificati TÜV.' }].map((p) => (
              <div key={p.title} className="rounded-2xl shadow-md p-6 bg-white">
                <h4 className="text-xl font-semibold mb-3">{p.title}</h4>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="servizi" className="py-20 bg-gray-100 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Servizi</h3>
          <p>
            Offriamo supporto tecnico e commerciale in ogni fase: dallo sviluppo del prodotto al controllo qualità, fino all’assistenza post-vendita.
          </p>
        </div>
      </section>

      <section id="qualita" className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Qualità & Ambiente</h3>
          <p>
            Tutte le materie prime in ingresso e i prodotti finiti vengono sottoposti a rigorosi controlli di qualità. Ci impegniamo a ridurre emissioni e impatto ambientale, supportando l’economia circolare e sviluppando prodotti biodegradabili certificati TÜV.
          </p>
        </div>
      </section>

      <section id="storia" className="py-20 bg-gray-100 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Storia</h3>
          <p>
            Dal 2000 ad oggi: oltre vent’anni di innovazione nel settore dei masterbatch, BIOcompound e composti plastici. Da distributori siamo cresciuti fino a diventare leader nella produzione di masterbatch colorati e neri.
          </p>
        </div>
      </section>

      <section id="news" className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">News & Case Studies</h3>
          <p>Scopri aggiornamenti, innovazioni e applicazioni dei nostri prodotti.</p>
        </div>
      </section>

      <section id="contatti" className="py-20 bg-gray-900 text-white px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Contattaci</h3>
          <p className="mb-6">Vuoi ricevere maggiori informazioni o un preventivo personalizzato?</p>
          <a href="mailto:info@mdplast.it" className="bg-red-600 text-white rounded-2xl px-6 py-3 text-lg hover:bg-red-700">
            Scrivici
          </a>
        </div>
      </section>

      <footer className="bg-black text-gray-400 text-center py-6">
        <p>© {new Date().getFullYear()} MD PLAST S.p.A. – All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
