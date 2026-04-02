'use client'

import { useState, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { ProductGrid } from '@/components/ProductGrid'
import { ProductModal } from '@/components/ProductModal'
import { FloatingAIButton } from '@/components/FloatingAIButton'
import { products, Product } from '@/lib/data'

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setTimeout(() => setSelectedProduct(null), 300)
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    const productsSection = document.getElementById('products')
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 rounded-full border-2 border-purple-500/30 animate-ping" />
            <div className="absolute inset-0 rounded-full border-2 border-t-purple-500 animate-spin" />
          </div>
          <p className="text-white/60 text-sm">Loading amazing deals...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-[#050505] relative overflow-hidden">
      {/* Background gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px]" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        <Hero onSearch={handleSearch} />
        
        <div id="products">
          <ProductGrid
            products={products}
            onProductClick={handleProductClick}
            searchQuery={searchQuery}
          />
        </div>

        {/* Footer */}
        <footer className="relative py-12 px-4 border-t border-white/5">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-lg font-semibold text-white">
                  Agentic <span className="text-gradient">AI</span>
                </span>
              </div>
              <p className="text-sm text-white/40">
                Powered by AI. Built for smart shoppers.
              </p>
              <div className="flex items-center gap-6">
                <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">
                  Privacy
                </a>
                <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">
                  Terms
                </a>
                <a href="#" className="text-sm text-white/60 hover:text-white transition-colors">
                  Contact
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      {/* Floating AI Button */}
      <FloatingAIButton />
    </main>
  )
}
