import { ChevronRight } from "lucide-react"
import Link from "next/link"
import MenuSection from "@/components/menu-section"
import ReservationForm from "@/components/reservation-form"
import BlogPreview from "@/components/blog-preview"
import ChatbotButton from "@/components/chatbot-button"

export default function RestaurantPage() {
  return (
    <main className="bg-black text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh]">
        <video className="absolute top-0 left-0 w-full h-full object-cover" autoPlay muted loop playsInline>
          <source src="/videos/restaurant-hero.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>

        <div className="relative h-full flex flex-col items-center justify-center text-white px-4">
          <div className="text-center">
            <h1 className="text-6xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
              Our Restaurant
            </h1>
            <div className="h-1 w-24 bg-gradient-to-r from-red-500 to-yellow-500 mx-auto mb-6"></div>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
              Experience culinary excellence in a futuristic setting
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#menu"
                className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 rounded-full font-bold text-white hover:from-red-700 hover:to-red-800 transition-all duration-300"
              >
                View Menu
              </a>
              <a
                href="#reservation"
                className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full font-bold text-white hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300"
              >
                Make Reservation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-white">
              Our <span className="text-red-500">Menu</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Discover our chef's innovative creations that blend traditional flavors with futuristic presentation
            </p>
          </div>

          <MenuSection />
        </div>
      </section>

      {/* Reservation Section */}
      <section id="reservation" className="py-20 bg-gradient-to-b from-black to-red-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-white">
              Make a <span className="text-yellow-500">Reservation</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Book your table now and prepare for an unforgettable dining experience
            </p>
          </div>

          <ReservationForm />
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-white">
              Latest from our <span className="text-red-500">Blog</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Stay updated with our latest culinary creations and events
            </p>
          </div>

          <BlogPreview />

          <div className="text-center mt-12">
            <Link
              href="/blog"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 rounded-full font-bold text-white hover:from-red-700 hover:to-red-800 transition-all duration-300"
            >
              <span>View All Blog Posts</span>
              <ChevronRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Chatbot */}
      <ChatbotButton />
    </main>
  )
}
