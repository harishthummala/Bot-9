import { ChevronRight } from "lucide-react"
import Link from "next/link"
import GamingGallery from "@/components/gaming-gallery"
import GamingEvents from "@/components/gaming-events"
import ChatbotButton from "@/components/chatbot-button"

export default function GamingPage() {
  return (
    <main className="bg-black text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh]">
        <video className="absolute top-0 left-0 w-full h-full object-cover" autoPlay muted loop playsInline>
          <source src="/videos/gaming-hero.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>

        <div className="relative h-full flex flex-col items-center justify-center text-white px-4">
          <div className="text-center">
            <h1 className="text-6xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-yellow-500 to-red-500 bg-clip-text text-transparent">
              Gaming Zone
            </h1>
            <div className="h-1 w-24 bg-gradient-to-r from-yellow-500 to-red-500 mx-auto mb-6"></div>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
              Immerse yourself in cutting-edge gaming experiences
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#arcade"
                className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full font-bold text-white hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300"
              >
                Arcade Games
              </a>
              <a
                href="#vr"
                className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 rounded-full font-bold text-white hover:from-red-700 hover:to-red-800 transition-all duration-300"
              >
                VR Experiences
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Arcade Section */}
      <section id="arcade" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-white">
              Arcade <span className="text-yellow-500">Games</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              From retro classics to modern marvels, our arcade section has something for everyone
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Arcade Game Cards */}
            {[1, 2, 3, 4, 5, 6].map((game) => (
              <div
                key={game}
                className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-2xl overflow-hidden border border-gray-800 group hover:border-yellow-500 transition-all duration-300"
              >
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={`/images/arcade${game}.jpg`}
                    alt={`Arcade Game ${game}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-white">Arcade Experience {game}</h3>
                  <p className="text-gray-300 mb-4">
                    Experience the thrill of our high-tech arcade games with stunning graphics and immersive gameplay.
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-yellow-500 font-bold">₹200 / 30 min</span>
                    <button className="px-4 py-2 bg-gray-800 rounded-full text-white hover:bg-yellow-500 transition-colors duration-300">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VR Section */}
      <section id="vr" className="py-20 bg-gradient-to-b from-black to-red-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-white">
              VR <span className="text-red-500">Experiences</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Step into new worlds with our cutting-edge virtual reality setups
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-16">
            <div className="relative h-[400px] rounded-2xl overflow-hidden">
              <video className="w-full h-full object-cover" autoPlay muted loop playsInline>
                <source src="/videos/vr-experience.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
            </div>

            <div className="text-white">
              <h3 className="text-4xl font-bold mb-6 bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
                Next-Level VR Gaming
              </h3>
              <p className="text-xl mb-8 text-gray-300">
                Our VR zone features the latest technology and a wide range of experiences, from heart-pounding
                adventures to relaxing explorations. Each station is equipped with high-end VR headsets and controllers
                for the most immersive experience possible.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-gray-900/50 backdrop-blur-sm p-4 rounded-xl">
                  <h4 className="text-red-500 font-bold mb-2">Adventure Games</h4>
                  <p className="text-gray-300">Thrilling action-packed experiences</p>
                </div>
                <div className="bg-gray-900/50 backdrop-blur-sm p-4 rounded-xl">
                  <h4 className="text-red-500 font-bold mb-2">Simulation</h4>
                  <p className="text-gray-300">Realistic driving and flying sims</p>
                </div>
                <div className="bg-gray-900/50 backdrop-blur-sm p-4 rounded-xl">
                  <h4 className="text-red-500 font-bold mb-2">Multiplayer</h4>
                  <p className="text-gray-300">Compete with friends in VR</p>
                </div>
                <div className="bg-gray-900/50 backdrop-blur-sm p-4 rounded-xl">
                  <h4 className="text-red-500 font-bold mb-2">Exploration</h4>
                  <p className="text-gray-300">Discover new worlds and environments</p>
                </div>
              </div>

              <button className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 rounded-full font-bold text-white hover:from-red-700 hover:to-red-800 transition-all duration-300">
                Book VR Session
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-white">
              Gaming <span className="text-yellow-500">Gallery</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Take a look at our gaming environment and past events
            </p>
          </div>

          <GamingGallery />
        </div>
      </section>

      {/* Events Section */}
      <section className="py-20 bg-gradient-to-b from-black to-red-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-white">
              Upcoming <span className="text-red-500">Events</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Join us for tournaments, competitions, and special gaming nights
            </p>
          </div>

          <GamingEvents />

          <div className="text-center mt-12">
            <Link
              href="/events"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full font-bold text-white hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300"
            >
              <span>View All Events</span>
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
