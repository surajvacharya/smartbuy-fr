'use client'

import { useRef, useEffect, useState } from 'react'
import { X, Star, TrendingDown, Truck, Bot, Sparkles, ExternalLink } from 'lucide-react'
import { gsap } from 'gsap'
import { Product, formatPrice } from '@/lib/data'
import { PriceChart } from './PriceChart'

interface ProductModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const modalRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const sellersRef = useRef<HTMLDivElement>(null)
  const [aiInsight, setAiInsight] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const insights = [
    'Lowest price in the last 30 days!',
    'Best time to buy - price dropped 15% this month.',
    'Price is expected to drop further during the sale season.',
    'Similar products are priced 20% higher on average.',
  ]

  useEffect(() => {
    if (isOpen && product) {
      document.body.style.overflow = 'hidden'

      // Animate modal opening
      const tl = gsap.timeline()

      tl.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      )
        .fromTo(
          modalRef.current,
          { scale: 0.9, opacity: 0, y: 50 },
          { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' },
          '-=0.1'
        )
        .fromTo(
          contentRef.current?.children || [],
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 0.4, ease: 'power2.out' },
          '-=0.2'
        )

      // Animate seller cards
      if (sellersRef.current) {
        gsap.fromTo(
          sellersRef.current.children,
          { x: 30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.15,
            duration: 0.5,
            delay: 0.5,
            ease: 'power2.out',
          }
        )
      }

      // Start AI insight typewriter
      setIsTyping(true)
      const randomInsight = insights[Math.floor(Math.random() * insights.length)]
      let i = 0
      setAiInsight('')
      const typeInterval = setInterval(() => {
        if (i < randomInsight.length) {
          setAiInsight(randomInsight.slice(0, i + 1))
          i++
        } else {
          clearInterval(typeInterval)
          setIsTyping(false)
        }
      }, 30)

      return () => {
        clearInterval(typeInterval)
      }
    } else {
      document.body.style.overflow = ''
    }
  }, [isOpen, product])

  const handleClose = () => {
    const tl = gsap.timeline({
      onComplete: onClose,
    })

    tl.to(modalRef.current, {
      scale: 0.9,
      opacity: 0,
      y: 50,
      duration: 0.3,
      ease: 'power2.in',
    }).to(
      overlayRef.current,
      { opacity: 0, duration: 0.2, ease: 'power2.in' },
      '-=0.1'
    )
  }

  if (!isOpen || !product) return null

  const lowestPriceSeller = product.sellers.reduce((prev, current) =>
    prev.price < current.price ? prev : current
  )

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === overlayRef.current) handleClose()
      }}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl glass-strong"
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <X className="w-5 h-5 text-white" />
        </button>

        <div ref={contentRef} className="p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Product Info */}
            <div className="space-y-6">
              {/* Product Image */}
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-white/5">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  crossOrigin="anonymous"
                />
                {product.isBestDeal && (
                  <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-500/20 border border-green-500/50">
                    <TrendingDown className="w-3.5 h-3.5 text-green-400" />
                    <span className="text-xs font-medium text-green-400">BEST DEAL</span>
                  </div>
                )}
              </div>

              {/* Product Details */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full bg-purple-500/20 text-xs font-medium text-purple-400">
                    {product.category}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  {product.name}
                </h2>
                <p className="text-white/60 leading-relaxed mb-4">
                  {product.description}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-white/20'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-white">
                    {product.rating} ({product.reviews.toLocaleString('en-IN')} reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-white">
                    {formatPrice(product.currentPrice)}
                  </span>
                  <span className="text-lg text-white/40 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="px-2 py-1 rounded-lg bg-green-500/20 text-green-400 text-sm font-medium">
                    Save {formatPrice(product.savings)}
                  </span>
                </div>
              </div>

              {/* Price History Chart */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <TrendingDown className="w-5 h-5 text-purple-400" />
                  Price History
                </h3>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <PriceChart data={product.priceHistory} />
                </div>
              </div>
            </div>

            {/* Right Column - Sellers */}
            <div className="space-y-6">
              {/* AI Insights Panel */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 rounded-lg bg-purple-500/20">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                  </div>
                  <span className="text-sm font-medium text-purple-400">AI Insight</span>
                </div>
                <p className="text-white leading-relaxed">
                  {aiInsight}
                  {isTyping && <span className="typewriter-cursor" />}
                </p>
              </div>

              {/* Seller List */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">
                  Compare Prices Across Sellers
                </h3>
                <div ref={sellersRef} className="space-y-3">
                  {product.sellers.map((seller) => {
                    const isLowest = seller.price === lowestPriceSeller.price
                    return (
                      <div
                        key={seller.name}
                        className={`relative p-4 rounded-xl transition-all duration-300 ${
                          isLowest
                            ? 'bg-gradient-to-r from-green-500/10 to-cyan-500/10 border-2 border-green-500/50 neon-glow-green'
                            : 'bg-white/5 border border-white/10 hover:bg-white/10'
                        }`}
                      >
                        {isLowest && (
                          <div className="absolute -top-2 left-4 px-2 py-0.5 rounded-full bg-green-500 text-[10px] font-bold text-black">
                            LOWEST PRICE
                          </div>
                        )}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                              <span className="text-lg font-bold text-white/80">
                                {seller.name.charAt(0)}
                              </span>
                            </div>
                            <div>
                              <h4 className="font-semibold text-white">{seller.name}</h4>
                              <div className="flex items-center gap-2 text-sm text-white/60">
                                <Truck className="w-3.5 h-3.5" />
                                <span>
                                  {seller.inStock
                                    ? `Delivery in ${seller.deliveryDays} days`
                                    : 'Out of Stock'}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-2">
                              <span className="text-xl font-bold text-white">
                                {formatPrice(seller.price)}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-400 text-xs font-medium">
                                -{seller.discount}%
                              </span>
                            </div>
                            <span className="text-sm text-white/40 line-through">
                              {formatPrice(seller.originalPrice)}
                            </span>
                          </div>
                        </div>
                        <button
                          className={`w-full mt-4 py-2.5 rounded-xl font-medium flex items-center justify-center gap-2 transition-all ${
                            seller.inStock
                              ? isLowest
                                ? 'bg-green-500 hover:bg-green-600 text-black'
                                : 'bg-white/10 hover:bg-white/20 text-white'
                              : 'bg-white/5 text-white/40 cursor-not-allowed'
                          }`}
                          disabled={!seller.inStock}
                        >
                          {seller.inStock ? (
                            <>
                              Visit {seller.name}
                              <ExternalLink className="w-4 h-4" />
                            </>
                          ) : (
                            'Out of Stock'
                          )}
                        </button>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* AI Negotiator Button */}
              <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 text-white font-semibold flex items-center justify-center gap-3 hover:opacity-90 transition-opacity animated-gradient">
                <Bot className="w-5 h-5" />
                Deploy AI Negotiator
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
