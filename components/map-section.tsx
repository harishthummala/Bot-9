"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { MapPin, Clock, Phone } from "lucide-react"

export default function MapSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })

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
            Find <span className="text-yellow-500">Us</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Located in the heart of the city, Bot 9 is easily accessible and ready to welcome you
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-1 text-white"
          >
            <div className="bg-gray-900/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-800 h-full">
              <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
                Contact Information
              </h3>

              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="text-red-500 mr-4 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold text-lg mb-1">Address</h4>
                    <p className="text-gray-300">Bot 9 AI Restaurant, Visakhapatnam, Andhra Pradesh, India</p>
                    <a
                      href="https://www.google.com/maps/place/బోట్+9+AI+తేమేడ్+రెస్టారెంట్/@17.7966935,83.3538734,17z/data=!4m14!1m7!3m6!1s0x3a395b4ef6cc2f61:0xda7536c70de0abb!2z4LCs4LGL4LCf4LGNIDkgQUkg4LCk4LGH4LCu4LGH4LCh4LGNIOCwsOCxhuCwuOCxjeCwn-CwvuCwsOCxhuCwguCwn-CxjQ!8m2!3d17.7966935!4d83.3538734!16s%2Fg%2F11stxcw7w1!3m5!1s0x3a395b4ef6cc2f61:0xda7536c70de0abb!8m2!3d17.7966935!4d83.3538734!16s%2Fg%2F11stxcw7w1?entry=ttu&g_ep=EgoyMDI1MDQyMy4wIKXMDSoASAFQAw%3D%3D"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-yellow-500 hover:underline mt-2 inline-block"
                    >
                      Get Directions
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="text-red-500 mr-4 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold text-lg mb-1">Opening Hours</h4>
                    <p className="text-gray-300">Monday - Thursday: 11:00 AM - 10:00 PM</p>
                    <p className="text-gray-300">Friday - Sunday: 11:00 AM - 12:00 AM</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="text-red-500 mr-4 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold text-lg mb-1">Contact</h4>
                    <p className="text-gray-300">Phone: +91 98765 43210</p>
                    <p className="text-gray-300">Email: info@bot9restaurant.com</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2 h-[400px] rounded-2xl overflow-hidden"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3800.2954256075087!2d83.35387341487767!3d17.796693487818388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a395b4ef6cc2f61%3A0xda7536c70de0abb!2z4LCs4LGL4LCf4LGNIDkgQUkg4LCk4LGH4LCu4LGH4LCh4LGNIOCwsOCxhuCwuOCxjeCwn-CwvuCwsOCxhuCwguCwn-CxjQ!5e0!3m2!1sen!2sus!4v1650000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-2xl"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
