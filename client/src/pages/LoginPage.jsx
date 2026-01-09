import React, { useState } from 'react'
import { useAuthStore } from '../lib/useAuthStore'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { Link, Navigate } from 'react-router-dom'

const LoginPage = () => {

    const [ShowPass, setShowPass] = useState(false)
    const [Form, setForm] = useState({
        email: "",
        password: ""
    })

    const { login, isLoggingIn } = useAuthStore()



    const validateForm = () => {
        if (!Form.email) return toast.error("Email is required");
        if (!/\S+@\S+\.\S+/.test(Form.email)) return toast.error("Invalid Email Format");
        if (!Form.password) return toast.error("Password is required");

        if (Form.password.length < 6) return toast.error("Password must be at least 6 characters");

        return true
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        const success = validateForm()



        if (success === true) {

       
            login(Form)


        }

    }
 

  

    return (
      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-neutral-50">
    
        {/* LEFT  */}
        <div className="flex items-center justify-center px-6">
          <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md border border-neutral-200">
    
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-semibold text-neutral-900">
                Hello!!
              </h1>
              <p className="text-neutral-500 text-sm mt-1">
                Sign in to access your notes
              </p>
            </div>
    
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
    
              {/* Email */}
              <div>
                <label className="text-sm font-medium text-neutral-700">
                  Email
                </label>
                <input
                  type="email"
                  value={Form.email}
                  onChange={(e) =>
                    setForm({ ...Form, email: e.target.value })
                  }
                  placeholder="you@notes.app"
                  className="mt-1 w-full px-4 py-2.5 border border-neutral-300 rounded-lg
                             focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                />
              </div>
    
              {/* Password */}
              <div>
                <label className="text-sm font-medium text-neutral-700">
                  Password
                </label>
    
                <div className="relative mt-1">
                  <input
                    type={ShowPass ? "text" : "password"}
                    value={Form.password}
                    onChange={(e) =>
                      setForm({ ...Form, password: e.target.value })
                    }
                    placeholder="••••••••"
                    className="w-full px-4 py-2.5 pr-12 border border-neutral-300 rounded-lg
                               focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                  />
    
                  <button
                    type="button"
                    onClick={() => setShowPass(!ShowPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
                  >
                    {ShowPass ? <Eye size={18} /> : <EyeOff size={18} />}
                  </button>
                </div>
              </div>
    
              {/* Submit */}
              <button
                disabled={isLoggingIn}
                className={`w-full py-2.5 rounded-lg font-medium transition
                  ${
                    isLoggingIn
                      ? "bg-neutral-300 text-neutral-600 cursor-not-allowed"
                      : "bg-neutral-900 text-white hover:bg-neutral-800"
                  }
                `}
              >
                {isLoggingIn ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="size-5 animate-spin" />
                    Signing in...
                  </span>
                ) : (
                  "Sign In"
                )}
              </button>
            </form>
    
            {/* Footer */}
            <p className="text-sm text-neutral-500 text-center mt-6">
              New here?
              <Link
                to="/signup"
                className="text-neutral-900 ml-1 font-medium hover:underline"
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>
    
        {/* RIGHT */}
        <div className="hidden lg:flex flex-col justify-center px-16 bg-neutral-900 text-white">
    
          <h2 className="text-4xl font-semibold leading-tight">
            Capture ideas.<br />Organize thoughts.
          </h2>
    
          <p className="mt-4 text-neutral-300 max-w-md">
            A simple, fast, and secure notes app to help you stay focused
            and productive every day.
          </p>
    
          <ul className="mt-8 space-y-3 text-neutral-300">
            <li>🗒️ Create & edit notes instantly</li>
            <li>🔐 Secure authentication</li>
            <li>⚡ Fast & distraction-free</li>
            <li>📱 Sync across devices</li>
          </ul>
        </div>
    
      </div>
    );
    
      



}

export default LoginPage;