
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
      <nav className="bg-gray-900 text-white px-8 py-4 shadow-lg">

        <div className="flex justify-between items-center">

          {/* Logo */}
          <h1 className="text-2xl font-bold text-blue-400">
            MyWebsite
          </h1>

          {/* Links */}
          <div className="flex gap-8 text-lg font-medium">

            <Link
              to='/'
              className="hover:text-blue-400 transition duration-300"
            >
              Home
            </Link>

            <Link
              to='/About'
              className="hover:text-blue-400 transition duration-300"
            >
              About
            </Link>

            <Link
              to='/Services'
              className="hover:text-blue-400 transition duration-300"
            >
              Service
            </Link>

          </div>

        </div>
      </nav>
    </>
  )
}

export default Navbar
