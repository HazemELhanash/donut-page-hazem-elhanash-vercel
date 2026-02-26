// components/Navbar.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: 'transparent',
        backdropFilter: 'none',
        padding: '1.5rem 5%',           // Percentage padding → scales nicely, good edge space
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',       // Center the whole content
        borderBottom: 'none',
      }}
    >
      {/* Inner container to control max width and closer grouping */}
      <div
        style={{
          width: '100%',
          maxWidth: '1400px',           // Prevents spreading too much on ultra-wide screens
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Left: Logo + Donut text */}
        <Link 
          href="/" 
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            textDecoration: 'none',
          }}
        >
          <Image
            src="/images/logo.png"
            alt="Donut Logo"
            width={56}
            height={56}
            priority
          />
          <span
            style={{
              fontFamily: 'var(--font-baloo)',
              fontSize: '2.4rem',
              fontWeight: 'bold',
              color: 'var(--text-color)',
            }}
          >
            Donut
          </span>
        </Link>

        {/* Right: Nav Links + Order Now */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4rem',                  // Reduced central gap → left & right groups closer
          }}
          className="desktop-nav"
        >
          <div style={{ display: 'flex', gap: '3.5rem' }}>
            <Link 
              href="/" 
              style={{ 
                fontFamily: 'var(--font-inter)',
                fontWeight: 500,
                fontSize: '1.25rem',
                color: 'var(--text-color)',
              }}
            >
              Home
            </Link>
            <Link 
              href="/menu" 
              style={{ 
                fontFamily: 'var(--font-inter)',
                fontWeight: 500,
                fontSize: '1.25rem',
                color: 'var(--text-color)',
              }}
            >
              Menu
            </Link>
            <Link 
              href="/story" 
              style={{ 
                fontFamily: 'var(--font-inter)',
                fontWeight: 500,
                fontSize: '1.25rem',
                color: 'var(--text-color)',
              }}
            >
              Our Story
            </Link>
            <Link 
              href="/reviews" 
              style={{ 
                fontFamily: 'var(--font-inter)',
                fontWeight: 500,
                fontSize: '1.25rem',
                color: 'var(--text-color)',
              }}
            >
              Reviews
            </Link>
          </div>

          <button
            style={{
              fontFamily: 'var(--font-manrope)',
              fontWeight: 600,
              fontSize: '1.25rem',
              padding: '1rem 2.5rem',
            }}
          >
            Order Now
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={toggleMenu}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            fontSize: '2.5rem',
            cursor: 'pointer',
            color: 'var(--text-color)',
          }}
          className="hamburger"
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: '5%',
            right: '5%',
            background: 'rgba(255,255,255,0.97)',
            padding: '3.5rem 2rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2.5rem',
            boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
            maxWidth: '1400px',
            margin: '0 auto',
          }}
        >
          <Link 
            href="/" 
            onClick={toggleMenu}
            style={{ 
              fontFamily: 'var(--font-inter)',
              fontSize: '1.6rem',
              color: 'var(--text-color)',
            }}
          >
            Home
          </Link>
          <Link 
            href="/menu" 
            onClick={toggleMenu}
            style={{ 
              fontFamily: 'var(--font-inter)',
              fontSize: '1.6rem',
              color: 'var(--text-color)',
            }}
          >
            Menu
          </Link>
          <Link 
            href="/story" 
            onClick={toggleMenu}
            style={{ 
              fontFamily: 'var(--font-inter)',
              fontSize: '1.6rem',
              color: 'var(--text-color)',
            }}
          >
            Our Story
          </Link>
          <Link 
            href="/reviews" 
            onClick={toggleMenu}
            style={{ 
              fontFamily: 'var(--font-inter)',
              fontSize: '1.6rem',
              color: 'var(--text-color)',
            }}
          >
            Reviews
          </Link>
          <button
            onClick={toggleMenu}
            style={{
              fontFamily: 'var(--font-manrope)',
              fontSize: '1.6rem',
              padding: '1.3rem 3.5rem',
              width: '90%',
              maxWidth: '320px',
            }}
          >
            Order Now
          </button>
        </div>
      )}
    </nav>
  );
}