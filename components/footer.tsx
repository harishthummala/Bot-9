import Link from "next/link"
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-gray-800">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
              BOT 9
            </h3>
            <p className="text-gray-300 mb-6">
              The perfect fusion of culinary excellence and gaming excitement. Experience the future of entertainment
              and dining in one place.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-red-500 transition-colors duration-300">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-500 transition-colors duration-300">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-500 transition-colors duration-300">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-500 transition-colors duration-300">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-300 hover:text-yellow-500 transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/restaurant" className="text-gray-300 hover:text-yellow-500 transition-colors duration-300">
                  Restaurant
                </Link>
              </li>
              <li>
                <Link href="/gaming" className="text-gray-300 hover:text-yellow-500 transition-colors duration-300">
                  Gaming Zone
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-yellow-500 transition-colors duration-300">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-gray-300 hover:text-yellow-500 transition-colors duration-300">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-yellow-500 transition-colors duration-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="text-red-500 mr-3 mt-1 flex-shrink-0" size={18} />
                <span className="text-gray-300">Bot 9 AI Restaurant, Visakhapatnam, Andhra Pradesh, India</span>
              </li>
              <li className="flex items-center">
                <Phone className="text-red-500 mr-3 flex-shrink-0" size={18} />
                <span className="text-gray-300">+91 98765 43210</span>
              </li>
              <li className="flex items-center">
                <Mail className="text-red-500 mr-3 flex-shrink-0" size={18} />
                <span className="text-gray-300">info@bot9restaurant.com</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Opening Hours</h4>
            <ul className="space-y-3">
              <li className="flex justify-between">
                <span className="text-gray-300">Monday - Thursday</span>
                <span className="text-yellow-500">11:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-300">Friday - Saturday</span>
                <span className="text-yellow-500">11:00 AM - 12:00 AM</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-300">Sunday</span>
                <span className="text-yellow-500">11:00 AM - 10:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Bot 9 Restaurant & Gaming Zone. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link href="/terms" className="text-gray-400 text-sm hover:text-yellow-500 transition-colors duration-300">
              Terms of Service
            </Link>
            <Link
              href="/privacy"
              className="text-gray-400 text-sm hover:text-yellow-500 transition-colors duration-300"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
