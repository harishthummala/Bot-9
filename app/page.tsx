import Link from "next/link"
import { Play, ChevronDown } from "lucide-react"
import VideoHero from "@/components/video-hero"
import FoodShowcase from "@/components/food-showcase"
import GamingShowcase from "@/components/gaming-showcase"
import ReviewsSection from "@/components/reviews-section"
import MapSection from "@/components/map-section"
import ChatbotButton from "@/components/chatbot-button"

export default function Home() {
  return (
    <main className="relative">
      {/* Hero Section */}
      <VideoHero />

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-white animate-bounce">
        <p className="mb-2 font-bold">Scroll to Explore</p>
        <ChevronDown size={24} />
      </div>

      {/* Main Content */}
      <section className="bg-black text-white py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between mb-20">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
                Two Worlds Collide
              </h2>
              <p className="text-xl mb-8">
                Experience the perfect fusion of culinary excellence and gaming excitement at Bot 9 - where every visit
                is an adventure for your taste buds and your competitive spirit.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/restaurant"
                  className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 rounded-full font-bold text-white hover:from-red-700 hover:to-red-800 transition-all duration-300 flex items-center"
                >
                  <span>Explore Restaurant</span>
                </Link>
                <Link
                  href="/gaming"
                  className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full font-bold text-white hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300 flex items-center"
                >
                  <span>Discover Gaming</span>
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 relative">
              <div className="w-full h-[400px] rounded-2xl overflow-hidden relative">
                <video className="w-full h-full object-cover" autoPlay muted loop playsInline>
                  <source src="/videos/restaurant-gaming-fusion.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <button className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md p-5 rounded-full hover:bg-white/30 transition-all duration-300">
                  <Play className="text-white" size={30} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Restaurant Section Preview */}
      <FoodShowcase />

      {/* Gaming Section Preview */}
      <GamingShowcase />

      {/* Reviews Section */}
      <ReviewsSection />

      {/* Map Section */}
      <MapSection />

      {/* Chatbot */}
      <ChatbotButton />
    </main>
  )
}
