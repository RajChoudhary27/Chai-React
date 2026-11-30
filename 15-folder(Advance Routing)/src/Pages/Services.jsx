
import React from 'react'

const Services = () => {
  return (
    <div className="min-h-[80vh] bg-gray-100 px-6 py-16">

      <div className="max-w-6xl mx-auto text-center">

        <h1 className="text-4xl font-bold text-blue-600 mb-4">
          Our Services
        </h1>

        <p className="text-gray-600 text-lg mb-12">
          We provide amazing services to help you grow your skills.
        </p>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition duration-300">
            <div className="text-5xl mb-4">💻</div>

            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              Web Development
            </h2>

            <p className="text-gray-600">
              Build modern and responsive websites using HTML, CSS,
              JavaScript and React.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition duration-300">
            <div className="text-5xl mb-4">🎨</div>

            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              UI/UX Design
            </h2>

            <p className="text-gray-600">
              Create beautiful and user-friendly designs for modern
              web applications.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition duration-300">
            <div className="text-5xl mb-4">🚀</div>

            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              React Development
            </h2>

            <p className="text-gray-600">
              Develop fast, interactive and reusable web applications
              using React.
            </p>
          </div>

        </div>

      </div>
    </div>
  )
}

export default Services
