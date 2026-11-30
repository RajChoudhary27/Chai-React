import React from 'react'

import { Routes, Route, Link, Outlet, useParams, Navigate } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import About from './Pages/About'
import Services from './Pages/Services'
import Error from './Pages/Error'

/*
================================================================================
  NOTES: ADVANCE ROUTING CONCEPTS (React Router DOM)
================================================================================

  1. NESTED ROUTING (<Route> ke andar <Route> + <Outlet />):
     - Jab ek parent page ke andar sub-pages dikhane hote hain, tab parent
       <Route path="/Services" element={<ServicesLayout />}> ke andar child
       <Route> likhte hain.
     - Parent component (`ServicesLayout`) mein `<Outlet />` lagana zaroori
       hai — isi jagah par active child route render hota hai.
     - Child route ke `path` mein shuru mein `/` nahi lagate (relative path):
       - `index` => exact `/Services` par render hota hai
       - `path="web"` => `/Services/web`
       - `path=":id"` => `/Services/:id`

  2. SLASH MEIN `:id` LAGANA (Dynamic Route) AUR LINK KARTE WAQT `/${id}`:
     - Route mein `:id` ek dynamic parameter/placeholder hota hai:
       `<Route path=":id" element={<ServiceDetail />} />`
       Yeh `/Services/101`, `/Services/react`, etc. kisi bhi value ko match karega.
     - Link karte waqt template literal (backticks) mein `/${item.id}` lagate hain:
       `<Link to={`/Services/${item.id}`}>...</Link>`
       Isse click karne par URL dynamically `/Services/101` (ya jo bhi id ho) ban jaata hai.

  3. `useParams()` HOOK:
     - Target component (`ServiceDetail`) ke andar `const { id } = useParams()`
       likhkar URL se `:id` ki value nikalte hain.
     - Destructuring ka naam wahi hona chahiye jo route mein `:` ke baad likha hai
       (route mein `:id` hai toh `const { id } = useParams()`).
================================================================================
*/

const SERVICES_LIST = [
  { id: '101', title: 'React Development', desc: 'SPA & Advance Routing with React.' },
  { id: '102', title: 'UI/UX Design', desc: 'Responsive UI using Tailwind CSS.' },
  { id: '103', title: 'Backend API', desc: 'REST APIs with Node.js & Express.' },
]

// Parent Layout Component for Nested Routing (/Services)
const ServicesLayout = () => {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Services />

      {/* Nested Navigation & Dynamic :id Links */}
      <div className="flex flex-wrap gap-3 my-4 border-b pb-4">
        <Link
          to="/Services"
          className="px-3 py-1 bg-gray-800 text-white rounded hover:bg-gray-700"
        >
          All Services (Index)
        </Link>

        {/* Static nested route link -> /Services/web */}
        <Link
          to="/Services/web"
          className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-500"
        >
          Web (Nested)
        </Link>

        {/* Link karte waqt slash mein dynamic id lagana -> /Services/101, /Services/102 */}
        {SERVICES_LIST.map((item) => (
          <Link
            key={item.id}
            to={`/Services/${item.id}`}
            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-500"
          >
            {item.title} (ID: {item.id})
          </Link>
        ))}
      </div>

      {/* Yahan par child route (<Route index />, web, ya :id) render hoga */}
      <Outlet />
    </div>
  )
}

// Index Child Route (/Services)
const ServicesIndex = () => {
  return (
    <div className="p-4 border rounded bg-gray-50">
      <h2 className="text-xl font-semibold">Services Home (Index Route)</h2>
      <p className="text-gray-600 mt-1">
        Upar kisi bhi link par click karo — nested route aur <code>useParams</code> ka result yahan dikhega.
      </p>
    </div>
  )
}

// Static Nested Child Route (/Services/web)
const WebService = () => {
  return (
    <div className="p-4 border rounded bg-indigo-50">
      <h2 className="text-xl font-semibold">Web Development (Nested Route)</h2>
      <p className="text-gray-700 mt-1">Yeh `/Services/web` child route se render hua hai.</p>
    </div>
  )
}

// Dynamic Child Route (/Services/:id) using useParams()
const ServiceDetail = () => {
  const { id } = useParams()
  const service = SERVICES_LIST.find((item) => item.id === id)

  return (
    <div className="p-4 border rounded bg-blue-50">
      <h2 className="text-xl font-semibold">Service Detail (useParams)</h2>
      <p className="mt-2">
        URL se mila <strong>id</strong>: <code className="px-2 py-0.5 bg-white rounded border">{id}</code>
      </p>
      {service ? (
        <div className="mt-2">
          <p className="font-medium">{service.title}</p>
          <p className="text-gray-700">{service.desc}</p>
        </div>
      ) : (
        <p className="text-gray-600 mt-2">
          Dynamic ID <code>{id}</code> ke liye route match hua!
        </p>
      )}
      <Link to="/Services" className="inline-block mt-3 text-blue-600 underline">
        ← Back to Services
      </Link>
    </div>
  )
}

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="*" element={<Error />} />
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />

        {/* Navbar mein '/Service' link hai, usko '/Services' par bhej diya */}
        <Route path="/Service" element={<Navigate to="/Services" replace />} />

        {/* Nested Routing under /Services */}
        <Route path="/Services" element={<ServicesLayout />}>
          <Route index element={<ServicesIndex />} />
          <Route path="web" element={<WebService />} />
          <Route path=":id" element={<ServiceDetail />} />
        </Route>
      </Routes>

      <Footer />
    </>
  )
}

export default App