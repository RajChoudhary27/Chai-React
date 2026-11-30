
import React from 'react'

const Home = () => {
  return (
    <div className="min-h-[80vh] bg-gray-100 flex items-center justify-center px-6">

      <div className="text-center max-w-2xl">

        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Welcome to My Website
        </h1>

        <p className="text-lg text-gray-600 mb-8">
          Learn React, explore new technologies and build amazing projects.
        </p>

        <div className="flex justify-center gap-4">

          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
            Get Started
          </button>

          <button className="border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition">
            Learn More
          </button>

        </div>

      </div>

    </div>
  )
}

export default Home
