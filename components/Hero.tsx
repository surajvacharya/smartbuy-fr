'use client'

import { useRef, useEffect, useState } from 'react'
import { Search, Sparkles, ArrowRight } from 'lucide-react'
import { gsap } from 'gsap'

interface HeroProps {
  onSearch: (query: string) => void
}

export function Hero({ onSearch }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const searchRef = useRef<HTMLDivElement>(null)
  const blob1Ref = useRef<HTMLDivElement>(null)
  const blob2Ref = useRef<HTMLDivElement>(null)
  const blob3Ref = useRef<HTMLDivElement>(null)

  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [placeholderIndex, setPlaceholderIndex] = useState(0)

  const placeholders = [
    'Search iPhone 15 Pro...',
    'Search Sony headphones...',
    'Search Nike sneakers...',
    'Search skincare products...',
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [placeholders.length])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate blobs
      gsap.to(blob1Ref.current, {
        x: 100,
        y: -50,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to(blob2Ref.current, {
        x: -80,
        y: 60,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to(blob3Ref.current, {
        x: 60,
        y: 80,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      // Animate hero content
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(
        titleRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 }
      )
        .fromTo(
          subtitleRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.5'
        )
        .fromTo(
          searchRef.current,
          { y: 30, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.8 },
          '-=0.4'
        )
    }, heroRef)

    return () => ctx.revert()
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      onSearch(searchQuery)
    }
  }

  return (
    <div
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Animated gradient blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          ref={blob1Ref}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px]"
        />
        <div
          ref={blob2Ref}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px]"
        />
        <div
          ref={blob3Ref}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-600/15 rounded-full blur-[128px]"
        />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-purple-500/30">
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span className="text-sm text-white/80">AI-Powered Price Intelligence</span>
        </div>

        {/* Title */}
        <h1
          ref={titleRef}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
        >
          <span className="text-gradient">Agentic</span>
          <br />
          <span className="text-white">Browser</span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-12 text-balance"
        >
          Your personal AI shopper. Compare prices across platforms, track price history,
          and get intelligent recommendations in real-time.
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSubmit}>
          <div
            ref={searchRef}
            className={`relative max-w-2xl mx-auto transition-all duration-300 ${
              isSearchFocused ? 'neon-glow-purple' : ''
            }`}
          >
            <div
              className={`relative flex items-center rounded-2xl transition-all duration-300 ${
                isSearchFocused
                  ? 'bg-white/10 border-2 border-purple-500/50'
                  : 'bg-white/5 border-2 border-white/10'
              }`}
            >
              <Search className="absolute left-6 w-5 h-5 text-white/50" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                placeholder={placeholders[placeholderIndex]}
                className="w-full bg-transparent py-5 pl-14 pr-32 text-lg text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="submit"
                className="absolute right-3 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium hover:opacity-90 transition-opacity"
              >
                <span className="hidden sm:inline">Search</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </form>

        {/* Quick categories */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <span className="text-sm text-white/40">Popular:</span>
          {['iPhone 15', 'AirPods Pro', 'Nike Jordan', 'Skincare'].map((item) => (
            <button
              key={item}
              onClick={() => {
                setSearchQuery(item)
                onSearch(item)
              }}
              className="px-4 py-1.5 text-sm text-white/70 hover:text-white bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-all"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
