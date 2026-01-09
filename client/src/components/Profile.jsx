import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { useAuthStore } from '../lib/useAuthStore';

const Profile = () => {
  const [showPassword, setShowPassword] = useState(false);

const {updateProfile}= useAuthStore();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });


  const handleUpdateProfile = (e) => {
    e.preventDefault();

    // Basic validation example
    if (showPassword) {
      if (!form.oldPassword || !form.newPassword || !form.confirmPassword) {
        toast.error("Please fill all password fields");
        return;
      }

      if (form.newPassword !== form.confirmPassword) {
        toast.error("New Passwords do not match")
        return;
      }

      if (form.newPassword.length < 6) return toast.error("Password must be at least 6 characters");

    }


    console.log("Updated data:", form);
    updateProfile(form)
   

  };


  return (
   
    
<div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
  <div className="w-full max-w-xl bg-white border border-gray-200 rounded-2xl shadow-lg p-8">

    {/* Header */}
    <div className="mb-6">
      <h1 className="text-2xl font-semibold text-gray-900">
        Profile Settings
      </h1>
      <p className="text-sm text-gray-500 mt-1">
        Update your personal information
      </p>
    </div>

    {/* Profile Form */}
    <form onSubmit={handleUpdateProfile} className="space-y-5">

      {/* Full Name */}
      <div>
        <label className="text-sm font-medium text-gray-700">
          Full Name
        </label>
        <input
          type="text"
          value={form.fullName}
          onChange={(e) =>
            setForm({ ...form, fullName: e.target.value })
          }
          className="mt-1 w-full px-4 py-2.5 border border-gray-300 rounded-lg
                     focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Email */}
      <div>
        <label className="text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          type="email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          className="mt-1 w-full px-4 py-2.5 border border-gray-300 rounded-lg
                     focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Change Password Toggle */}
      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="text-sm font-medium text-blue-600 hover:underline"
      >
        Change Password
      </button>

      {/* Password Section */}
      {showPassword && (
        <div className="space-y-4 pt-4 border-t border-gray-200">

          <div>
            <label className="text-sm font-medium text-gray-700">
              Current Password
            </label>
            <input
              type="password"
              value={form.oldPassword}
              onChange={(e) =>
                setForm({ ...form, oldPassword: e.target.value })
              }
              className="mt-1 w-full px-4 py-2.5 border border-gray-300 rounded-lg
                         focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              New Password
            </label>
            <input
              type="password"
              value={form.newPassword}
              onChange={(e) =>
                setForm({ ...form, newPassword: e.target.value })
              }
              className="mt-1 w-full px-4 py-2.5 border border-gray-300 rounded-lg
                         focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              Confirm New Password
            </label>
            <input
              type="password"
              value={form.confirmPassword}
              onChange={(e) =>
                setForm({ ...form, confirmPassword: e.target.value })
              }
              className="mt-1 w-full px-4 py-2.5 border border-gray-300 rounded-lg
                         focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      )}

      {/* Save Button */}
      <div className="flex justify-end pt-4">
        <button
          type="submit"
          className="px-6 py-2.5 rounded-lg font-medium text-white
                     bg-blue-600 hover:bg-blue-700 transition"
        >
          Save Changes
        </button>
      </div>

    </form>
  </div>
</div>



  )
}

export default Profile;