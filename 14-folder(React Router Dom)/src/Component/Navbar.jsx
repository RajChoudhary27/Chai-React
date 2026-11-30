
import React from 'react'
import { Link } from 'react-router-dom'

export const Navbar = () => {
  return (
    <>
      <nav className="w-full bg-gray-900 text-white px-8 py-4 shadow-lg">

        <div className="max-w-7xl mx-auto flex justify-between items-center">

          {/* Logo */}
          <h1 className="text-2xl font-bold text-blue-400">
            My Trial Website
          </h1>

          {/* Navigation Links */}
          <div className="flex gap-8 items-center">

            <Link
              to="/"
              className="text-lg hover:text-blue-400 transition duration-300"
            >
              Home
            </Link>

            <Link
              to="/About"
              className="text-lg hover:text-blue-400 transition duration-300"
            >
              About
            </Link>

            <Link
              to="/Services"
              className="text-lg hover:text-blue-400 transition duration-300"
            >
              Services
            </Link>

          </div>

        </div>
      </nav>
    </>
  )
}
