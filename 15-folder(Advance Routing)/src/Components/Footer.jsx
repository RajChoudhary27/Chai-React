
import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white px-8 py-10">

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Website Info */}
        <div>
          <h1 className="text-2xl font-bold text-blue-400 mb-4">
            MyWebsite
          </h1>

          <p className="text-gray-400 leading-relaxed">
            Learn new technologies, explore web development
            and build amazing projects with us.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold mb-4">
            Quick Links
          </h2>

          <div className="flex flex-col gap-3 text-gray-400">
            <Link to="/" className="hover:text-blue-400 transition">Home</Link>
            <Link to="/About" className="hover:text-blue-400 transition">About</Link>
            <Link to="/Services" className="hover:text-blue-400 transition">Services</Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-xl font-semibold mb-4">
            Contact Us
          </h2>

          <p className="text-gray-400 mb-2">
            Email: info@mywebsite.com
          </p>

          <p className="text-gray-400">
            Phone: +91 9876543210
          </p>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center">

        <p className="text-gray-400 text-sm">
          © 2026 MyWebsite. All Rights Reserved.
        </p>

      </div>

    </footer>
  )
}

export default Footer
