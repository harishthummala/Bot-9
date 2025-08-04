"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { ChevronRight } from "lucide-react"

const popularDishes = [
  {
    id: 1,
    name: "Fusion Sushi Platter",
    description: "A futuristic take on traditional sushi with neon-colored rice and innovative flavor combinations.",
    image: "/images/dish1.jpg",
    video: "/videos/dish1.mp4",
  },
  {
    id: 2,
    name: "Molecular Gastronomy Burger",
    description: "Our signature burger with science-inspired elements that create a taste explosion in your mouth.",
    image: "/images/dish2.jpg",
    video: "/videos/dish2.mp4",
  },
  {
    id: 3,
    name: "Holographic Dessert",
    description: "A visually stunning dessert that combines traditional flavors with modern presentation techniques.",
    image: "/images/dish3.jpg",
    video: "/videos/dish3.mp4",
  },
]

export default function FoodShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % popularDishes.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-black to-red-950">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 text-white">
            Culinary <span className="text-yellow-500">Excellence</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Experience our chef's masterpieces that blend traditional flavors with futuristic presentation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[500px] rounded-2xl overflow-hidden"
          >
            {popularDishes.map((dish, index) => (
              <div
                key={dish.id}
                className={`absolute inset-0 transition-opacity duration-1000 ${index === activeIndex ? "opacity-100" : "opacity-0"}`}
              >
                <video className="w-full h-full object-cover" autoPlay muted loop playsInline>
                  <source src={dish.video} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white"
          >
            <h3 className="text-4xl font-bold mb-6 bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
              {popularDishes[activeIndex].name}
            </h3>
            <p className="text-xl mb-8 text-gray-300">{popularDishes[activeIndex].description}</p>

            <div className="flex gap-3 mb-8">
              {popularDishes.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${index === activeIndex ? "bg-yellow-500 w-10" : "bg-gray-500"}`}
                />
              ))}
            </div>

            <Link
              href="/restaurant"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 rounded-full font-bold text-white hover:from-red-700 hover:to-red-800 transition-all duration-300"
            >
              <span>Explore Full Menu</span>
              <ChevronRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
