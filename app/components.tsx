'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md">
      <nav className="container-custom py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold">RP</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Regina Pacis</h1>
            <p className="text-xs text-gray-600">Hove</p>
          </div>
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <ul
          className={`${
            isOpen ? 'flex' : 'hidden'
          } md:flex flex-col md:flex-row gap-4 md:gap-8 absolute md:relative top-16 md:top-0 left-0 right-0 bg-white md:bg-transparent p-4 md:p-0 shadow-md md:shadow-none z-50`}
        >
          <li>
            <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="text-gray-700 hover:text-blue-600 font-medium">
              About
            </Link>
          </li>
          <li>
            <Link href="/programs" className="text-gray-700 hover:text-blue-600 font-medium">
              Programs
            </Link>
          </li>
          <li>
            <Link href="/admissions" className="text-gray-700 hover:text-blue-600 font-medium">
              Admissions
            </Link>
          </li>
          <li>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 font-medium">
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 mt-20">
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-10">
          <div>
            <h3 className="text-white font-bold mb-4">About Regina Pacis</h3>
            <p className="text-sm text-gray-400">
              Providing quality education in Hove since our founding. We foster growth across all dimensions of student development.
            </p>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-gray-400 hover:text-white">About Us</Link></li>
              <li><Link href="/programs" className="text-gray-400 hover:text-white">Programs</Link></li>
              <li><Link href="/admissions" className="text-gray-400 hover:text-white">Admissions</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Information</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/calendar" className="text-gray-400 hover:text-white">School Calendar</Link></li>
              <li><Link href="/faq" className="text-gray-400 hover:text-white">FAQ</Link></li>
              <li><Link href="/news" className="text-gray-400 hover:text-white">News</Link></li>
              <li><Link href="/regulations" className="text-gray-400 hover:text-white">School Regulations</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-4">Contact</h3>
            <p className="text-sm text-gray-400 mb-2">
              Boechoutsesteenweg 87A<br />
              2540 Hove, Belgium
            </p>
            <p className="text-sm text-gray-400 mb-1">📞 +32 3 455 68 58</p>
            <p className="text-sm text-gray-400">✉️ info@regpacho.be</p>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">© 2025 Regina Pacisinstituut - All Rights Reserved</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">Facebook</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
