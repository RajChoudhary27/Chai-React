
import React from 'react'
import { Link } from 'react-router-dom'

const Error = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-100 px-6">

      <div className="text-center">

        <h1 className="text-9xl font-extrabold text-blue-600">
          404
        </h1>

        <h2 className="text-3xl font-bold text-gray-800 mt-4">
          Oops! Page Not Found
        </h2>

        <p className="text-gray-600 text-lg mt-4 mb-8">
          The page you are looking for doesn't exist
          or has been moved.
        </p>

        <Link
          to="/"
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 shadow-md"
        >
          Go Back Home
        </Link>

      </div>

    </div>
  )
}

export default Error
