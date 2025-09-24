import { useState, useEffect } from "react";
import { Sun, Moon, Menu, X, User, ShoppingCart, Search, Heart } from "lucide-react";
import { Link } from "react-router-dom";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  // Apply DaisyUI theme
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-base-100 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Brand */}
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl lg:text-4xl font-extrabold bg-gradient-to-r from-blue-500 Alternates to-indigo-500 bg-clip-text text-transparent">
              ShopEase
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex space-x-2">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`px-3 py-2 rounded-md text-black transition-all duration-300 font-medium ${item.highlight
                  ? "text-black dark:text-blue-400 dark:hover:text-blue-300"
                  : "text-black dark:text-gray-300 dark:hover:text-blue-400"
                  }`}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-3">
            {/* Wishlist */}
            <Link to={"/favorite"}>
              <button className="relative p-2 rounded-full text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400">
                <Heart size={20} />
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">0</span>
              </button>
            </Link>

            {/* Cart */}
            <Link to={"/card"}>
              <button className="relative p-2 rounded-full text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400">
                <ShoppingCart size={20} />
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">0</span>
              </button>
            </Link>

            {/* Theme Toggle (DaisyUI swap style) */}
            <label className="swap swap-rotate">
              <input type="checkbox" onChange={toggleTheme} checked={theme === "dark"} />
              <Sun className="swap-on w-6 h-6 text-yellow-400" />
              <Moon className="swap-off w-6 h-6 text-gray-800" />
            </label>

            {/* Login  login */}
            <Link to="/login">
              <button className="hidden lg:flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 shadow-md">
                <User size={16} className="mr-2" />
                Login
              </button>
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-md text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-base-100 shadow-md transition-all duration-500 ease-in-out overflow-hidden">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-4 py-3 rounded-md hover:bg-base-200 transition-all duration-300 font-medium"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <button className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300">
              <User size={16} className="mr-2" />
              Login
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
