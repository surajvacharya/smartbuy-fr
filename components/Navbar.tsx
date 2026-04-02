'use client'

import { useState, useRef, useEffect } from 'react'
import { Search, Mic, Menu, X, Sparkles } from 'lucide-react'
import { gsap } from 'gsap'

export function Navbar() {
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const searchRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const micRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (navRef.current) {
      gsap.fromTo(
        navRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      )
    }
  }, [])

  useEffect(() => {
    if (searchRef.current) {
      gsap.to(searchRef.current, {
        scale: isSearchFocused ? 1.02 : 1,
        duration: 0.3,
        ease: 'power2.out',
      })
    }
  }, [isSearchFocused])

  const handleMicClick = () => {
    if (micRef.current) {
      gsap.to(micRef.current, {
        scale: 1.2,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: 'power2.out',
      })
    }
  }

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 glass"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-lg blur opacity-75" />
              <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-[#0a0a0a]">
                <Sparkles className="w-5 h-5 text-purple-400" />
              </div>
            </div>
            <span className="text-lg font-semibold text-white hidden sm:block">
              Agentic <span className="text-gradient">AI</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm text-white/80 hover:text-white transition-colors">
              Home
            </a>
            <a href="#" className="text-sm text-white/80 hover:text-white transition-colors">
              Trending
            </a>
            <a href="#" className="text-sm text-white/80 hover:text-white transition-colors">
              Categories
            </a>
          </div>

          {/* Search Bar */}
          <div
            ref={searchRef}
            className={`flex-1 max-w-xl transition-all duration-300 ${
              isSearchFocused ? 'neon-glow-purple' : ''
            }`}
          >
            <div
              className={`relative flex items-center rounded-full transition-all duration-300 ${
                isSearchFocused
                  ? 'bg-white/10 border border-purple-500/50'
                  : 'bg-white/5 border border-white/10'
              }`}
            >
              <Search className="absolute left-4 w-4 h-4 text-white/50" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                placeholder="Search iPhone, sneakers, skincare..."
                className="w-full bg-transparent py-2.5 pl-11 pr-12 text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                ref={micRef}
                onClick={handleMicClick}
                className="absolute right-3 p-1.5 rounded-full bg-purple-500/20 hover:bg-purple-500/30 transition-colors"
              >
                <Mic className="w-4 h-4 text-purple-400" />
                <span className="absolute inset-0 rounded-full animate-ping bg-purple-500/30" />
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 text-white" />
            ) : (
              <Menu className="w-5 h-5 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass border-t border-white/10">
          <div className="px-4 py-4 space-y-3">
            <a
              href="#"
              className="block px-4 py-2 text-sm text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              Home
            </a>
            <a
              href="#"
              className="block px-4 py-2 text-sm text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              Trending
            </a>
            <a
              href="#"
              className="block px-4 py-2 text-sm text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              Categories
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
