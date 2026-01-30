// src/pages/Login.jsx
import { FiUser, FiLock } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const navigate = useNavigate()
  const bgImage =
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1920&q=80";

    const toAdmin = ()=>{
        navigate("/admin")
    }
  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Login Card */}
      <div className="relative w-96 rounded-2xl bg-white/90 p-8 shadow-2xl backdrop-blur-md">
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">
          Admin Login
        </h2>

        <div className="space-y-4">
          <div className="flex items-center gap-2 rounded-lg border px-3 py-2">
            <FiUser className="text-gray-400" />
            <input
              type="text"
              placeholder="Username"
              className="w-full bg-transparent outline-none"
            />
          </div>

          <div className="flex items-center gap-2 rounded-lg border px-3 py-2">
            <FiLock className="text-gray-400" />
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-transparent outline-none"
            />
          </div>

          <button onClick={toAdmin} className="cursor-pointer mt-2 w-full rounded-lg bg-indigo-600 py-2 font-medium text-white transition hover:bg-indigo-700">
            Login
          </button>
        </div>
      </div>
    </div>
  );
}
