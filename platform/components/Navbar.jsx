import React from 'react'

export default function Navbar({ dark, setDark }) {
  return (
    <header className="fixed w-full z-30 bg-white/80 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-xl font-semibold text-slate-900">Autoria<span className="text-amber-500">.</span></a>

        {/* Desktop Menu */}
        <nav className="space-x-6 hidden md:flex items-center">
          <a href="#home" className="text-slate-600 hover:text-slate-900">Home</a>
          <a href="#services" className="text-slate-600 hover:text-slate-900">Services</a>
          <a href="#about" className="text-slate-600 hover:text-slate-900">About</a>
          <a href="#contact" className="text-slate-600 hover:text-slate-900">Contact</a>
          <button onClick={() => setDark(!dark)} className="p-2 text-sm border rounded">
            {dark ? 'Light' : 'Dark'}
          </button>
        </nav>

        <MobileMenu />
      </div>
    </header>
  )
}

function MobileMenu() {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-md">
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-slate-700">
          {open ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {open && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg border-b border-slate-200 md:hidden animate-fade-in">
          <nav className="flex flex-col p-4 space-y-4 text-slate-700">
            <a href="#home" onClick={() => setOpen(false)}>Home</a>
            <a href="#services" onClick={() => setOpen(false)}>Services</a>
            <a href="#about" onClick={() => setOpen(false)}>About</a>
            <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
            <a href="#signup" className="px-4 py-2 rounded-full bg-amber-500 text-white text-center" onClick={() => setOpen(false)}>Get Started</a>
          </nav>
        </div>
      )}
    </>
  )
}