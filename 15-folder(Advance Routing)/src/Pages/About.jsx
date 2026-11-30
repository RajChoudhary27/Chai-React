
import React from 'react'

const About = () => {
  return (
    <div className="min-h-[80vh] bg-gray-100 flex items-center justify-center px-6">

      <div className="max-w-3xl bg-white p-10 rounded-2xl shadow-lg text-center">

        <h1 className="text-4xl font-bold text-blue-600 mb-6">
          About Us
        </h1>

        <p className="text-gray-600 text-lg leading-relaxed mb-6">
          Welcome to MyWebsite! We are passionate about technology,
          web development and creating amazing digital experiences.
          Our goal is to help people learn new skills and grow in
          the world of technology.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">

          <div className="bg-blue-50 p-5 rounded-xl">
            <h2 className="text-2xl font-bold text-blue-600">10+</h2>
            <p className="text-gray-600">Projects</p>
          </div>

          <div className="bg-blue-50 p-5 rounded-xl">
            <h2 className="text-2xl font-bold text-blue-600">5+</h2>
            <p className="text-gray-600">Technologies</p>
          </div>

          <div className="bg-blue-50 p-5 rounded-xl">
            <h2 className="text-2xl font-bold text-blue-600">100%</h2>
            <p className="text-gray-600">Passion</p>
          </div>

        </div>

        <button className="mt-8 bg-blue-600 text-white px-7 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300">
          Learn More
        </button>

      </div>

    </div>
  )
}

export default About

