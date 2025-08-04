"use client"

import { useRef } from "react"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { ChevronRight } from "lucide-react"

export default function GamingShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-red-950 to-black">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 text-white">
            Gaming <span className="text-red-500">Paradise</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Immerse yourself in cutting-edge arcade and VR experiences designed for gamers of all levels
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-2 lg:order-1 text-white"
          >
            <h3 className="text-4xl font-bold mb-6 bg-gradient-to-r from-yellow-500 to-red-500 bg-clip-text text-transparent">
              Next-Gen Gaming Experience
            </h3>
            <p className="text-xl mb-8 text-gray-300">
              Our gaming zone features the latest VR technology, classic arcade machines, and multiplayer setups for an
              unforgettable gaming adventure.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-gray-900/50 backdrop-blur-sm p-4 rounded-xl">
                <h4 className="text-yellow-500 font-bold mb-2">VR Adventures</h4>
                <p className="text-gray-300">Immersive virtual reality experiences</p>
              </div>
              <div className="bg-gray-900/50 backdrop-blur-sm p-4 rounded-xl">
                <h4 className="text-yellow-500 font-bold mb-2">Arcade Classics</h4>
                <p className="text-gray-300">Retro and modern arcade games</p>
              </div>
              <div className="bg-gray-900/50 backdrop-blur-sm p-4 rounded-xl">
                <h4 className="text-yellow-500 font-bold mb-2">Multiplayer Arena</h4>
                <p className="text-gray-300">Competitive gaming stations</p>
              </div>
              <div className="bg-gray-900/50 backdrop-blur-sm p-4 rounded-xl">
                <h4 className="text-yellow-500 font-bold mb-2">Gaming Events</h4>
                <p className="text-gray-300">Regular tournaments and competitions</p>
              </div>
            </div>

            <Link
              href="/gaming"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full font-bold text-white hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300"
            >
              <span>Explore Gaming Zone</span>
              <ChevronRight className="ml-2" size={20} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="order-1 lg:order-2 relative h-[500px] rounded-2xl overflow-hidden"
          >
            <video className="w-full h-full object-cover" autoPlay muted loop playsInline>
              <source src="/videos/gaming-zone.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
