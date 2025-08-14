'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import gsap from 'gsap'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const underlines = document.querySelectorAll('.underline')

    underlines.forEach((underline) => {
      const parent = underline.parentElement
      if (!parent) return

      parent.addEventListener('mouseenter', () => {
        gsap.to(underline, { width: '100%', duration: 0.3, ease: 'power2.out' })
      })

      parent.addEventListener('mouseleave', () => {
        gsap.to(underline, { width: '0%', duration: 0.3, ease: 'power2.out' })
      })
    })
  }, [])

  useEffect(() => {
    const menuToggle = document.getElementById('menu-toggle');
    const handler = () => {
      if (menuToggle && menuToggle instanceof HTMLInputElement) {
        setMenuOpen(menuToggle.checked);
      }
    };
    menuToggle?.addEventListener('change', handler);
    return () => menuToggle?.removeEventListener('change', handler);
  }, []);

  const handleMobileLinkClick = () => {
  setMenuOpen(false);
  const checkbox = document.getElementById('menu-toggle');
  if (checkbox && checkbox instanceof HTMLInputElement) {
    checkbox.checked = false;
  }
};

  // Helper for link paths
  const getHref = (fejlec:string) => {
    if (fejlec === 'Szolgáltatások') return '/szolgaltatasok'
    if (fejlec === 'Kapcsolat') return '/kapcsolat'
    return '/'
  }

  return (
    <nav className="top-0 left-0 shadow-sm">
      <div className="mx-auto px-12 py-8 flex justify-between items-center">
        <div className="text-xl font-bold">Globalingatlan</div>
        {/* Hamburger menu for mobile */}
        <div className="md:hidden relative">
          {/* This outer div acts as the peer group */}
          <input
            type="checkbox"
            className="peer hidden"
            id="menu-toggle"
          />

          {/* Label makes the whole icon clickable */}
          <label htmlFor="menu-toggle" className="block w-10 h-8 relative z-10">
            <div
              id="nav-icon3"
              className={`relative ${menuOpen ? 'open' : ''} transition-all duration-500`}
            >
              <span className="block absolute h-1.5 w-8 bg-black rounded opacity-100 left-0 top-2 transition-all duration-500"></span>
              <span className="block absolute h-1.5 w-8 bg-black rounded opacity-100 left-0 top-4 transition-all duration-500"></span>
              <span className="block absolute h-1.5 w-8 bg-black rounded opacity-100 left-0 top-4 transition-all duration-500"></span>
              <span className="block absolute h-1.5 w-8 bg-black rounded opacity-100 left-0 top-6 transition-all duration-500"></span>
            </div>
          </label>

          {/* Mobile menu that slides in */}
          <ul className="fixed top-0 right-0 w-full h-screen bg-gray-800 pt-24 pl-0 flex flex-col items-center gap-8 text-xl font-semibold transition-transform duration-500 translate-x-full peer-checked:translate-x-0 z-5">
            <li>
              <Link href="/" className="block px-4 py-2 text-white" onClick={handleMobileLinkClick}>
                Főoldal
              </Link>
            </li>
            <li>
              <Link href="/szolgaltatasok" className="block px-4 py-2 text-white" onClick={handleMobileLinkClick}>
                Szolgáltatások
              </Link>
            </li>
            <li>
              <Link href="/kapcsolat" className="block px-4 py-2 text-white" onClick={handleMobileLinkClick}>
                Kapcsolat
              </Link>
            </li>
          </ul>
        </div>
        {/* Desktop nav */}
        <ul className="hidden md:flex justify-end gap-8 lg:gap-16 ml-auto">
          {['Főoldal', 'Szolgáltatások', 'Kapcsolat'].map((text, index) => (
            <li key={index} className="relative">
              <Link href={getHref(text)}>
                <span className="text-lg font-semibold">{text}</span>
              </Link>
              <div className="underline absolute bottom-0 left-0 h-[3px] bg-amber-300" />
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}