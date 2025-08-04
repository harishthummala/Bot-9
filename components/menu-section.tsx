"use client"

import { useState } from "react"
import { motion } from "framer-motion"

const menuCategories = [
  { id: "starters", name: "Starters" },
  { id: "mains", name: "Main Courses" },
  { id: "desserts", name: "Desserts" },
  { id: "drinks", name: "Drinks" },
]

const menuItems = {
  starters: [
    {
      id: 1,
      name: "Neon Sushi Rolls",
      description: "Glowing sushi rolls with special ingredients that create a visual spectacle.",
      price: "₹450",
      image: "/images/dish-neon-sushi.jpg",
    },
    {
      id: 2,
      name: "Levitating Appetizer",
      description: "A molecular gastronomy creation that appears to float above the plate.",
      price: "₹550",
      image: "/images/dish-levitating.jpg",
    },
    {
      id: 3,
      name: "Digital Dumplings",
      description: "Interactive dumplings with QR codes that reveal their ingredients and story.",
      price: "₹400",
      image: "/images/dish-dumplings.jpg",
    },
  ],
  mains: [
    {
      id: 4,
      name: "Holographic Steak",
      description: "Premium steak served with a holographic display of its preparation process.",
      price: "₹1200",
      image: "/images/dish-steak.jpg",
    },
    {
      id: 5,
      name: "Pixel Pizza",
      description: "Artisanal pizza with toppings arranged in a pixel art pattern.",
      price: "₹850",
      image: "/images/dish-pizza.jpg",
    },
    {
      id: 6,
      name: "Cyber Curry",
      description: "Futuristic curry with color-changing properties as you mix it.",
      price: "₹750",
      image: "/images/dish-curry.jpg",
    },
  ],
  desserts: [
    {
      id: 7,
      name: "VR Ice Cream",
      description: "Ice cream served with a VR headset that enhances the flavor experience.",
      price: "₹650",
      image: "/images/dish-icecream.jpg",
    },
    {
      id: 8,
      name: "Quantum Chocolate Cake",
      description: "Chocolate cake with multiple flavor dimensions that change with each bite.",
      price: "₹550",
      image: "/images/dish-cake.jpg",
    },
    {
      id: 9,
      name: "3D Printed Pastry",
      description: "Custom pastry printed live at your table with your chosen design.",
      price: "₹500",
      image: "/images/dish-pastry.jpg",
    },
  ],
  drinks: [
    {
      id: 10,
      name: "Augmented Reality Cocktail",
      description: "Cocktail that reveals animations and stories when viewed through our app.",
      price: "₹600",
      image: "/images/drink-cocktail.jpg",
    },
    {
      id: 11,
      name: "Smoking Galaxy Mocktail",
      description: "Non-alcoholic drink that mimics the colors and movement of a galaxy.",
      price: "₹450",
      image: "/images/drink-mocktail.jpg",
    },
    {
      id: 12,
      name: "Biometric Tea",
      description: "Tea that changes color based on your body temperature when you hold the cup.",
      price: "₹350",
      image: "/images/drink-tea.jpg",
    },
  ],
}

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("starters")

  return (
    <div>
      {/* Menu Categories */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {menuCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`px-6 py-3 rounded-full font-bold transition-all duration-300 ${
              activeCategory === category.id
                ? "bg-gradient-to-r from-red-600 to-yellow-500 text-white"
                : "bg-gray-900 text-gray-300 hover:bg-gray-800"
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Menu Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {menuItems[activeCategory as keyof typeof menuItems].map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-2xl overflow-hidden border border-gray-800 group hover:border-red-500 transition-all duration-300"
          >
            <div className="h-48 overflow-hidden relative">
              <img
                src={item.image || "/placeholder.svg"}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-white">{item.name}</h3>
                <span className="text-yellow-500 font-bold">{item.price}</span>
              </div>
              <p className="text-gray-300 mb-4">{item.description}</p>
              <button className="w-full py-2 bg-gradient-to-r from-red-600 to-red-700 rounded-full font-bold text-white hover:from-red-700 hover:to-red-800 transition-all duration-300">
                Order Now
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
