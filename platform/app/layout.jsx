'use client'
import '../styles/globals.css'
import Navbar from '../components/Navbar'
import { useState } from 'react'

export default function RootLayout({ children }) {
  const [dark, setDark] = useState(false);

  return (
    <html lang="en">
      <body className={dark ? 'dark bg-slate-900 text-white antialiased' : 'antialiased text-slate-800 bg-white'}>
        <Navbar dark={dark} setDark={setDark} />
        {children}
      </body>
    </html>
  )
}