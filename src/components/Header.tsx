'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white'
      }`}
    >
      <div className="container-main">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="text-xl font-semibold text-primary">招标代理</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <Link href="/" className="nav-link px-4 py-2 text-foreground text-sm">
              首页
            </Link>
            <Link href="/articles" className="nav-link px-4 py-2 text-foreground text-sm">
              文章列表
            </Link>
            <Link href="/about" className="nav-link px-4 py-2 text-foreground text-sm">
              关于我们
            </Link>
            <Link href="/contact" className="nav-link px-4 py-2 text-foreground text-sm">
              联系方式
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4">
            <div className="flex flex-col space-y-1">
              <Link
                href="/"
                className="nav-link px-4 py-3 text-foreground text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                首页
              </Link>
              <Link
                href="/articles"
                className="nav-link px-4 py-3 text-foreground text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                文章列表
              </Link>
              <Link
                href="/about"
                className="nav-link px-4 py-3 text-foreground text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                关于我们
              </Link>
              <Link
                href="/contact"
                className="nav-link px-4 py-3 text-foreground text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                联系方式
              </Link>
            </div>
          </nav>
        )}
      </div>

      {/* Decoration Line */}
      <div className="h-0.5 bg-gradient-to-r from-primary via-blue-400 to-primary"></div>
    </header>
  );
}
