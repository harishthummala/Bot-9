"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageSquare, X, Send } from "lucide-react"

export default function ChatbotButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! Welcome to Bot 9. How can I assist you today?", isBot: true },
  ])
  const [input, setInput] = useState("")

  const handleSend = () => {
    if (input.trim() === "") return

    // Add user message
    setMessages((prev) => [...prev, { id: Date.now(), text: input, isBot: false }])
    setInput("")

    // Simulate bot response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          text: "Thanks for your message! Our team will get back to you shortly. Feel free to explore our restaurant menu and gaming zone in the meantime.",
          isBot: true,
        },
      ])
    }, 1000)
  }

  return (
    <>
      {/* Floating chat button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 z-50 p-4 rounded-full shadow-lg ${isOpen ? "bg-red-600" : "bg-gradient-to-r from-red-600 to-yellow-500"}`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isOpen ? <X className="text-white" size={24} /> : <MessageSquare className="text-white" size={24} />}
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-8 z-40 w-[350px] h-[500px] bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-800"
          >
            {/* Chat header */}
            <div className="bg-gradient-to-r from-red-600 to-yellow-500 p-4">
              <h3 className="text-white font-bold text-lg">Bot 9 Assistant</h3>
              <p className="text-white/80 text-sm">We're here to help!</p>
            </div>

            {/* Chat messages */}
            <div className="p-4 h-[360px] overflow-y-auto flex flex-col gap-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.isBot
                      ? "bg-gray-800 text-white self-start rounded-bl-none"
                      : "bg-gradient-to-r from-red-600 to-yellow-500 text-white self-end rounded-br-none"
                  }`}
                >
                  {message.text}
                </div>
              ))}
            </div>

            {/* Chat input */}
            <div className="p-4 border-t border-gray-800 bg-gray-950">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Type your message..."
                  className="flex-1 bg-gray-800 border border-gray-700 rounded-full px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
                <button
                  onClick={handleSend}
                  className="p-2 rounded-full bg-gradient-to-r from-red-600 to-yellow-500 text-white"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
