'use client'

import { useRef, useEffect, useState } from 'react'
import { Star, TrendingDown } from 'lucide-react'
import { gsap } from 'gsap'
import { Product, formatPrice } from '@/lib/data'

interface ProductCardProps {
  product: Product
  index: number
  onClick: () => void
}

export function ProductCard({ product, index, onClick }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: index * 0.1,
          ease: 'power3.out',
        }
      )
    }
  }, [index])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = (y - centerY) / 20
    const rotateY = (centerX - x) / 20

    gsap.to(cardRef.current, {
      rotateX: rotateX,
      rotateY: rotateY,
      duration: 0.3,
      ease: 'power2.out',
      transformPerspective: 1000,
    })
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        scale: 1.02,
        y: -8,
        duration: 0.3,
        ease: 'power2.out',
      })
    }
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        scale: 1.1,
        duration: 0.4,
        ease: 'power2.out',
      })
    }
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        scale: 1,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        duration: 0.3,
        ease: 'power2.out',
      })
    }
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        scale: 1,
        duration: 0.4,
        ease: 'power2.out',
      })
    }
  }

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative group cursor-pointer rounded-2xl overflow-hidden transition-all duration-300 ${
        isHovered ? 'neon-glow-purple' : ''
      }`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Card Background */}
      <div className="absolute inset-0 glass" />

      {/* Best Deal Badge */}
      {product.isBestDeal && (
        <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-500/20 border border-green-500/50 neon-glow-green">
          <TrendingDown className="w-3.5 h-3.5 text-green-400" />
          <span className="text-xs font-medium text-green-400">BEST DEAL</span>
        </div>
      )}

      {/* Category Badge */}
      <div className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30">
        <span className="text-xs font-medium text-purple-400">{product.category}</span>
      </div>

      <div className="relative p-4">
        {/* Image Container */}
        <div className="relative aspect-square rounded-xl overflow-hidden bg-white/5 mb-4">
          {!imageLoaded && (
            <div className="absolute inset-0 shimmer rounded-xl" />
          )}
          <div ref={imageRef} className="w-full h-full">
            <img
              src={product.image}
              alt={product.name}
              className={`w-full h-full object-cover transition-opacity duration-300 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
              crossOrigin="anonymous"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-3">
          <h3 className="text-base font-semibold text-white line-clamp-2 leading-tight">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-medium text-white">{product.rating}</span>
            </div>
            <span className="text-sm text-white/40">
              ({product.reviews.toLocaleString('en-IN')} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="space-y-1">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-white">
                {formatPrice(product.currentPrice)}
              </span>
              <span className="text-sm text-white/40 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            </div>
            <div className="flex items-center gap-1 text-green-400">
              <TrendingDown className="w-3.5 h-3.5" />
              <span className="text-sm font-medium">
                Save {formatPrice(product.savings)}
              </span>
            </div>
          </div>

          {/* Compare Button */}
          <button
            className={`w-full py-3 rounded-xl font-medium transition-all duration-300 ${
              isHovered
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                : 'bg-white/10 text-white/80 hover:bg-white/15'
            }`}
          >
            Compare Prices
          </button>
        </div>
      </div>
    </div>
  )
}
