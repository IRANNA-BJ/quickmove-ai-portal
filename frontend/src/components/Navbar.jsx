import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        {/* Logo */}

        <div className="flex items-center gap-2">

          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
            Q
          </div>

          <div>
            <h1 className="text-xl font-bold text-gray-900">
              QuickMove AI
            </h1>

            <p className="text-xs text-gray-500">
              Operations Platform
            </p>
          </div>

        </div>

        {/* Navigation */}

        <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">

          <a href="#" className="hover:text-blue-600">
            Home
          </a>

          <a href="#" className="hover:text-blue-600">
            Solutions
          </a>

          <a href="#" className="hover:text-blue-600">
            Features
          </a>

          <a href="#" className="hover:text-blue-600">
            Pricing
          </a>

          <a href="#" className="hover:text-blue-600">
            Contact
          </a>

        </nav>

        {/* Buttons */}

        <div className="flex gap-3">

          <Link to="/login">
            <button className="px-5 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition">
              Login
            </button>
          </Link>

          <Link to="/register">
            <button className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition">
              Register
            </button>
          </Link>

        </div>

      </div>
    </header>
  );
}

export default Navbar;