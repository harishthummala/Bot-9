"use client"

import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { X } from "lucide-react"

const galleryImages = [
  {
    id: 1,
    src: "/images/gallery1.jpg",
    alt: "Gaming station with neon lights",
    type: "image",
  },
  {
    id: 2,
    src: "/videos/gaming-clip1.mp4",
    alt: "Players enjoying VR games",
    type: "video",
  },
  {
    id: 3,
    src: "/images/gallery2.jpg",
    alt: "Arcade machines lineup",
    type: "image",
  },
  {
    id: 4,
    src: "/images/gallery3.jpg",
    alt: "Gaming tournament in progress",
    type: "image",
  },
  {
    id: 5,
    src: "/videos/gaming-clip2.mp4",
    alt: "Multiplayer gaming session",
    type: "video",
  },
  {
    id: 6,
    src: "/images/gallery4.jpg",
    alt: "VR experience zone",
    type: "image",
  },
]

export default function GamingGallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })

  return (
    <>
      <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {galleryImages.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative h-64 rounded-xl overflow-hidden cursor-pointer group"
            onClick={() => setSelectedImage(index)}
          >
            {item.type === "image" ? (
              <img
                src={item.src || "/placeholder.svg"}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            ) : (
              <video className="w-full h-full object-cover" muted loop playsInline autoPlay>
                <source src={item.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
              <div className="p-4">
                <p className="text-white font-medium">{item.alt}</p>
                <span className="text-xs text-gray-300">{item.type === "video" ? "Video" : "Image"}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white bg-red-600 rounded-full p-2 hover:bg-red-700 transition-colors duration-300"
          >
            <X size={24} />
          </button>

          <div className="max-w-4xl w-full max-h-[80vh]">
            {galleryImages[selectedImage].type === "image" ? (
              <img
                src={galleryImages[selectedImage].src || "/placeholder.svg"}
                alt={galleryImages[selectedImage].alt}
                className="w-full h-full object-contain"
              />
            ) : (
              <video className="w-full h-full object-contain" controls autoPlay>
                <source src={galleryImages[selectedImage].src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            )}
          </div>
        </div>
      )}
    </>
  )
}
