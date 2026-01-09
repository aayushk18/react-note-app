import { LogOut, MessageCircleIcon, Settings, User } from 'lucide-react'
import React from 'react'
import { useAuthStore } from '../lib/useAuthStore'
import { NavLink, Link } from 'react-router-dom';


const Navbar = () => {

    const { logout, authUser } = useAuthStore();

    return (
        <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
      
          <div className="flex h-16 items-center justify-between">
      
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 font-semibold text-lg text-gray-900"
            >
              <MessageCircleIcon className="text-blue-600" size={22} />
              <span className="hidden sm:inline">React Notes App</span>
            </Link>
      
            {/* Right Section */}
            <div className="flex items-center gap-4">
      
              {authUser && (
                <>
                  {/* Profile */}
                  <Link
                    to="/profile"
                    className="flex items-center gap-1 text-gray-600 hover:text-blue-600 transition"
                  >
                    <User size={20} />
                    <span className="hidden sm:inline text-sm font-medium">
                      {authUser.fullName}
                    </span>
                  </Link>
      
                  {/* Divider */}
                  <span className="hidden sm:block h-6 w-px bg-gray-300" />
      
                  {/* Logout */}
                  <button
                    onClick={logout}
                    className="flex items-center gap-1 text-gray-600 hover:text-red-500 transition"
                  >
                    <LogOut size={20} />
                    <span className="hidden sm:inline text-sm font-medium">
                      Logout
                    </span>
                  </button>
                </>
              )}
      
            </div>
          </div>
        </div>
      </nav>
      
      );
      

}

export default Navbar