import { Bars3Icon } from '@heroicons/react/24/solid';
import { useState } from 'react';

export default function Header() {
  const [toggleMenu, setToggleMenu] = useState(false);

  return (
    <header className="bg-blue-600 flex justify-between items-center px-6 py-4 fixed w-full top-0 z-50 shadow-md">
      {/* Logo */}
      <a className="text-white text-xl sm:text-2xl font-extrabold tracking-wide">
        Bhuvaneshwari Kathiresan
      </a>

      {/* Desktop Nav */}
      <nav className="hidden md:block">
        <ul className="flex space-x-6 text-white font-medium">
          <li><a href="#home" className="hover:text-green-300 transition">Home</a></li>
          <li><a href="#about" className="hover:text-green-300 transition">About</a></li>
          <li><a href="#projects" className="hover:text-green-300 transition">Projects</a></li>
          <li><a href="#contact" className="hover:text-green-300 transition">Contact</a></li>
        </ul>
      </nav>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setToggleMenu(!toggleMenu)}
        className="block md:hidden text-white focus:outline-none"
      >
        <Bars3Icon className="h-6 w-6" />
      </button>

      {/* Mobile Nav */}
      {toggleMenu && (
        <div className="absolute top-16 right-4 bg-blue-700 rounded-md shadow-lg py-4 px-6 w-48 md:hidden transition duration-300">
          <ul className="flex flex-col space-y-4 text-white font-medium">
            <li><a href="#home" onClick={() => setToggleMenu(false)}>Home</a></li>
            <li><a href="#about" onClick={() => setToggleMenu(false)}>About</a></li>
            <li><a href="#projects" onClick={() => setToggleMenu(false)}>Projects</a></li>
            <li><a href="#contact" onClick={() => setToggleMenu(false)}>Contact</a></li>
          </ul>
        </div>
      )}
    </header>
  );
}
