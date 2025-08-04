"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

export default function VideoHero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play()
    }
  }, [])

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <video
        ref={videoRef}
        className="absolute top-0 left-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/videos/hero-background.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-white px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-red-500 via-yellow-500 to-red-500 bg-clip-text text-transparent">
            BOT 9
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-red-500 to-yellow-500 mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Where culinary excellence meets gaming excitement
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              href="/restaurant"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 rounded-full font-bold text-white hover:from-red-700 hover:to-red-800 transition-all duration-300"
            >
              Restaurant
            </motion.a>
            <motion.a
              href="/gaming"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full font-bold text-white hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300"
            >
              Gaming Zone
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
