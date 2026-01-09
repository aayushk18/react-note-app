import React, { useState } from "react";
import { useAuthStore } from "../lib/useAuthStore";
import { Eye, EyeOff, Loader2, Upload } from "lucide-react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";



const SignupPage = () => {
  const [showPass, setShowPass] = useState(false);
  const [preview, setPreview] = useState(null);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    profilePic: null,
  });

  const { signup, isSigningUp } = useAuthStore();

  const validateForm = () => {

    if (!form.fullName) return toast.error("Full name is required");
    if (!form.email) return toast.error("Email is required");
    if (!/\S+@\S+\.\S+/.test(form.email))
      return toast.error("Invalid email format");
    if (!form.password) return toast.error("Password is required");
    if (form.password.length < 6) return toast.error("Password must be at least 6 characters");

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const success = validateForm();
    if (success === true) {
      signup(form);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }

    setForm({ ...form, profilePic: file });
    setPreview(URL.createObjectURL(file));
  };

  return (
   



    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-neutral-50">

  {/* LEFT  */}
  <div className="flex items-center justify-center px-6">
    <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md border border-neutral-200">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-neutral-900">
          Create your notes space 
        </h1>
        <p className="text-neutral-500 text-sm mt-1">
          Sign up to start writing and organizing
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Full Name */}
        <div>
          <label className="text-sm font-medium text-neutral-700">
            Full Name
          </label>
          <input
            type="text"
            value={form.fullName}
            onChange={(e) =>
              setForm({ ...form, fullName: e.target.value })
            }
            placeholder="John Doe"
            className="mt-1 w-full px-4 py-2.5 border border-neutral-300 rounded-lg
                       focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
          />
        </div>

        {/* Email */}
        <div>
          <label className="text-sm font-medium text-neutral-700">
            Email
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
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
              type={showPass ? "text" : "password"}
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              placeholder="••••••••"
              className="w-full px-4 py-2.5 pr-12 border border-neutral-300 rounded-lg
                         focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
            />

            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
            >
              {showPass ? <Eye size={18} /> : <EyeOff size={18} />}
            </button>
          </div>
        </div>

        {/* Submit */}
        <button
          disabled={isSigningUp}
          className={`w-full py-2.5 rounded-lg font-medium transition
            ${
              isSigningUp
                ? "bg-neutral-300 text-neutral-600 cursor-not-allowed"
                : "bg-neutral-900 text-white hover:bg-neutral-800"
            }
          `}
        >
          {isSigningUp ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 className="size-5 animate-spin" />
              Creating workspace...
            </span>
          ) : (
            "Create Account"
          )}
        </button>
      </form>

      {/* Footer */}
      <p className="text-sm text-neutral-500 text-center mt-6">
        Already have an account?
        <Link
          to="/login"
          className="text-neutral-900 ml-1 font-medium hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  </div>

  {/* RIGHT */}
  <div className="hidden lg:flex flex-col justify-center px-16 bg-neutral-900 text-white">

    <h2 className="text-4xl font-semibold leading-tight">
      Think clearly.<br />Write freely.
    </h2>

    <p className="mt-4 text-neutral-300 max-w-md">
      A distraction-free notes app built for ideas, tasks, and daily thoughts —
      accessible anywhere.
    </p>

    <ul className="mt-8 space-y-3 text-neutral-300">
      <li>🗒️ Create unlimited notes</li>
      <li>🔐 Secure & private</li>
      <li>⚡ Fast and lightweight</li>
      <li>📱 Sync across devices</li>
    </ul>
  </div>

</div>

  
  
  );
};

export default SignupPage;
