import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-4 bg-white shadow-md">

      <h1 className="text-2xl font-bold text-blue-600">
        LMS Portal
      </h1>

      <ul className="flex gap-8 text-gray-600 font-medium">
        <li className="hover:text-blue-600 cursor-pointer"><Link to="/">Home</Link></li>
    
        <li className="hover:text-blue-600 cursor-pointer"><Link to="/login">Login</Link></li>
        <li className="hover:text-blue-600 cursor-pointer"><Link to="/register">Register</Link></li>
      </ul>

    </nav>
  )
}

export default Navbar