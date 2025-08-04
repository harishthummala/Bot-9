"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Calendar, Clock, MapPin, Users } from "lucide-react"

const events = [
  {
    id: 1,
    title: "VR Tournament: Space Explorers",
    description:
      "Compete in our monthly VR tournament featuring the popular Space Explorers game. Great prizes for winners!",
    date: "May 15, 2023",
    time: "6:00 PM - 10:00 PM",
    location: "VR Zone, 2nd Floor",
    participants: "32 players max",
    image: "/images/event1.jpg",
  },
  {
    id: 2,
    title: "Retro Gaming Night",
    description: "Experience the classics with our retro gaming night featuring arcade machines from the 80s and 90s.",
    date: "May 22, 2023",
    time: "7:00 PM - 11:00 PM",
    location: "Arcade Zone, 1st Floor",
    participants: "Open to all",
    image: "/images/event2.jpg",
  },
  {
    id: 3,
    title: "Gaming & Dining Package",
    description: "Special package including a 3-course meal and 2 hours of unlimited gaming in our premium zone.",
    date: "Every Weekend",
    time: "12:00 PM - 10:00 PM",
    location: "Restaurant & Gaming Zones",
    participants: "Reservation required",
    image: "/images/event3.jpg",
  },
]

export default function GamingEvents() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })

  return (
    <div ref={ref} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {events.map((event, index) => (
        <motion.div
          key={event.id}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-2xl overflow-hidden border border-gray-800 group hover:border-yellow-500 transition-all duration-300"
        >
          <div className="h-48 overflow-hidden relative">
            <img
              src={event.image || "/placeholder.svg"}
              alt={event.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold mb-3 text-white group-hover:text-yellow-500 transition-colors duration-300">
              {event.title}
            </h3>
            <p className="text-gray-300 mb-4">{event.description}</p>

            <div className="space-y-2 mb-4">
              <div className="flex items-center text-gray-400">
                <Calendar size={16} className="mr-2 text-yellow-500" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center text-gray-400">
                <Clock size={16} className="mr-2 text-yellow-500" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center text-gray-400">
                <MapPin size={16} className="mr-2 text-yellow-500" />
                <span>{event.location}</span>
              </div>
              <div className="flex items-center text-gray-400">
                <Users size={16} className="mr-2 text-yellow-500" />
                <span>{event.participants}</span>
              </div>
            </div>

            <button className="w-full py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full font-bold text-white hover:from-yellow-600 hover:to-yellow-700 transition-all duration-300">
              Register Now
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
