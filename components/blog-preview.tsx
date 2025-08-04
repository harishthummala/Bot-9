"use client"

import { useRef } from "react"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { Calendar, User, ArrowRight } from "lucide-react"

const blogPosts = [
  {
    id: 1,
    title: "The Future of Dining: How Technology is Changing Restaurants",
    excerpt:
      "Explore how cutting-edge technology is transforming the dining experience from interactive tables to AI-powered recommendations.",
    image: "/images/blog1.jpg",
    date: "April 15, 2023",
    author: "Chef Alex",
    category: "Food Tech",
  },
  {
    id: 2,
    title: "Behind the Scenes: Creating Our Signature Holographic Dessert",
    excerpt:
      "Learn about the creative process and technology behind our most popular dessert that combines traditional flavors with futuristic presentation.",
    image: "/images/blog2.jpg",
    date: "March 28, 2023",
    author: "Pastry Chef Maya",
    category: "Recipes",
  },
  {
    id: 3,
    title: "Gaming and Dining: The Perfect Pairing for Modern Entertainment",
    excerpt:
      "Discover why the combination of premium dining and interactive gaming creates the ultimate social experience for today's consumers.",
    image: "/images/blog3.jpg",
    date: "February 10, 2023",
    author: "Entertainment Director Raj",
    category: "Gaming",
  },
]

export default function BlogPreview() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })

  return (
    <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {blogPosts.map((post, index) => (
        <motion.div
          key={post.id}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-2xl overflow-hidden border border-gray-800 group hover:border-red-500 transition-all duration-300"
        >
          <div className="h-48 overflow-hidden relative">
            <img
              src={post.image || "/placeholder.svg"}
              alt={post.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              {post.category}
            </div>
          </div>
          <div className="p-6">
            <div className="flex items-center text-sm text-gray-400 mb-3">
              <div className="flex items-center mr-4">
                <Calendar size={14} className="mr-1" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center">
                <User size={14} className="mr-1" />
                <span>{post.author}</span>
              </div>
            </div>
            <h3 className="text-xl font-bold mb-3 text-white group-hover:text-red-500 transition-colors duration-300">
              {post.title}
            </h3>
            <p className="text-gray-300 mb-4">{post.excerpt}</p>
            <Link
              href={`/blog/${post.id}`}
              className="inline-flex items-center text-yellow-500 font-bold hover:text-yellow-400 transition-colors duration-300"
            >
              <span>Read More</span>
              <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
