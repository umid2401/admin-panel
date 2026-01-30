import { NavLink, useNavigate } from "react-router-dom";
import {
    FiHome,
    FiUsers,
    FiUserCheck,
    FiLogOut,
    FiMenu,
} from "react-icons/fi";

export default function AdminLayout({ children }) {
    const navigate = useNavigate()
    const Login = () => {
        navigate("/")
    }
    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="hidden w-64 flex-col bg-gray-900 p-6 text-white md:flex">
                <h1 className="mb-8 text-2xl font-bold">Admin Panel</h1>

                <nav className="flex flex-1 flex-col gap-4">
                    <NavLink
                        to="/admin"
                        end   // <-- exact match
                        className={({ isActive }) =>
                            `flex items-center gap-3 rounded-lg px-3 py-2 transition ${isActive ? "bg-indigo-600" : "hover:bg-gray-800"
                            }`
                        }
                    >
                        <FiHome />
                        Dashboard
                    </NavLink>

                    <NavLink
                        to="/admin/teachers"
                        end
                        className={({ isActive }) =>
                            `flex items-center gap-3 rounded-lg px-3 py-2 transition ${isActive ? "bg-indigo-600" : "hover:bg-gray-800"
                            }`
                        }
                    >
                        <FiUserCheck />
                        Teachers
                    </NavLink>

                    <NavLink
                        to="/admin/students"
                        end
                        className={({ isActive }) =>
                            `flex items-center gap-3 rounded-lg px-3 py-2 transition ${isActive ? "bg-indigo-600" : "hover:bg-gray-800"
                            }`
                        }
                    >
                        <FiUsers />
                        Students
                    </NavLink>

                    <button onClick={Login} className="cursor-pointer mt-auto flex items-center gap-3 rounded-lg px-3 py-2 text-red-400 hover:bg-gray-800">
                        <FiLogOut />
                        Logout
                    </button>
                </nav>
            </aside>

            {/* Main content */}
            <div className="flex flex-1 flex-col">
                {/* Topbar */}
                <header className="flex items-center justify-between bg-white px-6 py-4 shadow">
                    <div className="flex items-center gap-3">
                        <FiMenu className="text-xl text-gray-600 md:hidden" />
                        <h2 className="text-lg font-semibold text-gray-800">
                            Admin Dashboard
                        </h2>
                    </div>

                    <div className="flex items-center gap-3">
                        <img
                            src="https://i.pravatar.cc/40"
                            alt="Admin"
                            className="h-10 w-10 rounded-full"
                        />
                        <span className="text-sm font-medium text-gray-700">Admin</span>
                    </div>
                </header>

                {/* Content */}
                <main className="flex-1 p-6">{children}</main>
            </div>
        </div>
    );
}
