"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"

const reviews = [
  {
    id: 1,
    name: "Alex Johnson",
    avatar: "/images/avatar1.jpg",
    rating: 5,
    text: "The perfect blend of amazing food and gaming fun! I spent hours enjoying both the delicious dishes and the VR gaming experience. Can't wait to come back!",
    date: "March 15, 2023",
  },
  {
    id: 2,
    name: "Samantha Lee",
    avatar: "/images/avatar2.jpg",
    rating: 5,
    text: "Bot 9 has revolutionized the dining experience. The fusion dishes are incredible, and being able to play games between courses makes for an unforgettable night out.",
    date: "April 22, 2023",
  },
  {
    id: 3,
    name: "Michael Chen",
    avatar: "/images/avatar3.jpg",
    rating: 4,
    text: "The VR gaming section is state-of-the-art, and the food is exceptional. The only reason I'm giving 4 stars is because it was so popular we had to wait for a table!",
    date: "May 10, 2023",
  },
]

export default function ReviewsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })

  return (
    <section ref={ref} className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 text-white">
            What Our <span className="text-red-500">Guests</span> Say
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Hear from visitors who have experienced the Bot 9 difference
          </p>
        </motion.div>

        <div className="relative">
          <div className="flex overflow-x-auto gap-6 pb-8 hide-scrollbar">
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-gradient-to-br from-gray-900 to-gray-950 p-8 rounded-2xl min-w-[350px] max-w-[400px] flex-1 border border-gray-800"
              >
                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 rounded-full overflow-hidden mr-4 border-2 border-yellow-500">
                    <img
                      src={review.avatar || "/placeholder.svg"}
                      alt={review.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">{review.name}</h4>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={i < review.rating ? "text-yellow-500 fill-yellow-500" : "text-gray-600"}
                        />
                      ))}
                      <span className="text-gray-400 text-sm ml-2">{review.date}</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-300">{review.text}</p>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center mt-8 gap-4">
            <button className="w-12 h-12 rounded-full bg-gray-900 flex items-center justify-center text-white hover:bg-red-600 transition-colors duration-300">
              <ChevronLeft size={24} />
            </button>
            <button className="w-12 h-12 rounded-full bg-gray-900 flex items-center justify-center text-white hover:bg-yellow-500 transition-colors duration-300">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
