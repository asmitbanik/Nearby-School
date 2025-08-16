import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GraduationCap, Search, Users, BarChart2, Menu, X, LineChart } from 'lucide-react';

export function Header() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-[#1a1a1a] border-b border-[#333333] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <img src="/logo.svg" alt="NearBy School Logo" className="h-8 w-8" />
            <span className="text-xl font-bold gradient-text">NearBy School</span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link
              to="/search"
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                isActive('/search')
                  ? 'text-[#FFE145] bg-[#333333]'
                  : 'text-gray-300 hover:text-[#FFE145] hover:bg-[#222222]'
              }`}
            >
              <Search className="h-5 w-5" />
              <span>Search</span>
            </Link>
            <Link
              to="/compare"
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                isActive('/compare')
                  ? 'text-[#FFE145] bg-[#333333]'
                  : 'text-gray-300 hover:text-[#FFE145] hover:bg-[#222222]'
              }`}
            >
              <BarChart2 className="h-5 w-5" />
              <span>Compare</span>
            </Link>
            <Link
              to="/features"
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                isActive('/features')
                  ? 'text-[#FFE145] bg-[#333333]'
                  : 'text-gray-300 hover:text-[#FFE145] hover:bg-[#222222]'
              }`}
            >
              <LineChart className="h-5 w-5" />
              <span>Analytics</span>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-300 hover:text-[#FFE145] hover:bg-[#222222]"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4">
            <div className="flex flex-col space-y-4">
              <Link
                to="/search"
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  isActive('/search')
                    ? 'text-[#FFE145] bg-[#333333]'
                    : 'text-gray-300 hover:text-[#FFE145] hover:bg-[#222222]'
                }`}
              >
                <Search className="h-5 w-5" />
                <span>Search</span>
              </Link>
              <Link
                to="/compare"
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  isActive('/compare')
                    ? 'text-[#FFE145] bg-[#333333]'
                    : 'text-gray-300 hover:text-[#FFE145] hover:bg-[#222222]'
                }`}
              >
                <BarChart2 className="h-5 w-5" />
                <span>Compare</span>
              </Link>
              <Link
                to="/features"
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  isActive('/features')
                    ? 'text-[#FFE145] bg-[#333333]'
                    : 'text-gray-300 hover:text-[#FFE145] hover:bg-[#222222]'
                }`}
              >
                <LineChart className="h-5 w-5" />
                <span>Analytics</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}