'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLedDropdownOpen, setIsLedDropdownOpen] = useState(false);

  const ledLightItems = [
    'LED DOWN LIGHTS',
    'LED GU10 SPOTLIGHT',
    'DOWN LIGHTS',
    'LED BULBS',
    'LED TUBES',
    'LED PANEL LIGHT',
    'EXIT/EMERGENCY',
    'HIGH BAY',
    'FLOOD LIGHTS',
    'STREET LIGHTS',
    'SOLAR LIGHTS',
    'STRIP LIGHTS',
    'INDUSTRIAL LIGHTS',
    'SPORTS LIGHTS',
    'EXPLOSION PROOF ATEX'
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-md fixed top-0 w-full z-50 border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo - Wix Style */}
          <div className="flex items-center">
            <Link href="/">
              <img src="https://static.wixstatic.com/media/244bcb_eb9b42d050034a8da1b3ea8b3a84dfc6~mv2.png/v1/fill/w_301,h_73,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/LOGO-PNG_edited.png" alt="Optimal Lights Logo" className="h-8" />
            </Link>
          </div>

          {/* Desktop Navigation - Wix Style */}
          <div className="hidden lg:flex items-center space-x-12">
            {/* LED LIGHTS Dropdown */}
            <div className="relative group">
              <button 
                className="text-gray-700 hover:text-gray-900 text-sm font-light tracking-wide transition-colors flex items-center space-x-1 py-2"
                onMouseEnter={() => setIsLedDropdownOpen(true)}
                onMouseLeave={() => setIsLedDropdownOpen(false)}
              >
                <span>PRODUCTS</span>
                <svg className="w-3 h-3 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {/* Dropdown Menu - Wix Style */}
              <div 
                className={`absolute top-full left-0 mt-2 w-72 bg-white border border-gray-100 shadow-xl transition-all duration-300 ${
                  isLedDropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'
                }`}
                onMouseEnter={() => setIsLedDropdownOpen(true)}
                onMouseLeave={() => setIsLedDropdownOpen(false)}
              >
                <div className="py-6 px-2">
                  {ledLightItems.map((item, index) => (
                    <Link
                      key={index}
                      href={`/products/${item.toLowerCase().replace(/\s+/g, '-').replace(/\//g, '-')}`}
                      className="block px-6 py-3 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-all duration-200 font-light tracking-wide"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* ALFANAR */}
            <Link 
              href="/alfanar" 
              className="text-gray-700 hover:text-gray-900 text-sm font-light tracking-wide transition-colors py-2"
            >
              ALFANAR
            </Link>

          </div>
          {/* CTA Buttons - Wix Style */}
          <div className="hidden lg:flex items-center space-x-4">
            <a 
                href="/assets/OptimalLight2024.pdf" 
                download="/assets/OptimalLight2024.pdf"
                className="bg-gray-900 text-white px-6 py-2 text-sm font-light tracking-wider hover:bg-gray-800 transition-all duration-300 flex items-center space-x-2"
            >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                </svg>
                <span>GET CATALOG</span>
            </a>
            <a 
                href="https://wa.me/+966567046929"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 text-white px-6 py-2 text-sm font-light tracking-wider hover:bg-green-700 transition-all duration-300 flex items-center space-x-2"
            >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.690z"/>
                </svg>
                <span>CONTACT</span>
            </a>
          </div>
          

          {/* Mobile menu button - Wix Style */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <svg className="block h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="block h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu - Wix Style */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white/95 backdrop-blur-md">
          <div className="px-8 py-8 space-y-6">
            {/* LED LIGHTS Mobile Dropdown */}
            <div>
              <button 
                onClick={() => setIsLedDropdownOpen(!isLedDropdownOpen)}
                className="text-gray-700 hover:text-gray-900 text-base font-light tracking-wide w-full text-left flex items-center justify-between py-2"
              >
                <span>PRODUCTS</span>
                <svg 
                  className={`w-3 h-3 opacity-60 transition-transform duration-200 ${isLedDropdownOpen ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {isLedDropdownOpen && (
                <div className="mt-4 ml-4 space-y-3 border-l border-gray-200 pl-4">
                  {ledLightItems.map((item, index) => (
                    <Link
                      key={index}
                      href={`/products/${item.toLowerCase().replace(/\s+/g, '-').replace(/\//g, '-')}`}
                      className="block text-sm text-gray-600 hover:text-gray-900 font-light tracking-wide"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link 
              href="/alfanar" 
              className="text-gray-700 hover:text-gray-900 text-base font-light tracking-wide block py-2"
            >
              ALFANAR
            </Link>
            
            
            <div className="space-y-3 pt-4">
              <a 
                href="/assets/OptimalLight2024.pdf" 
                download="/assets/OptimalLight2024.pdf"
                className="bg-gray-900 text-white px-6 py-3 text-sm font-light tracking-wider hover:bg-gray-800 transition-all duration-300 inline-flex items-center space-x-2"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                </svg>
                <span>GET CATALOG</span>
              </a>
              
              <a 
                href="https://wa.me/+966567046929"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 text-white px-6 py-3 text-sm font-light tracking-wider hover:bg-green-700 transition-all duration-300 inline-flex items-center space-x-2 ml-3"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.690z"/>
                </svg>
                <span>CONTACT</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;