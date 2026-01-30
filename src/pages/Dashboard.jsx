// src/pages/admin/Dashboard.jsx
import {
  FiUsers,
  FiUserCheck,
  FiBookOpen,
  FiTrendingUp,
} from "react-icons/fi";

export default function Dashboard() {
  return (
    <div className="p-6">
      {/* Page title */}
      <h1 className="mb-6 text-2xl font-bold text-gray-800">
        Dashboard
      </h1>

      {/* Stats cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl bg-white p-5 shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Teachers</p>
              <h2 className="text-3xl font-bold text-gray-800">12</h2>
            </div>
            <div className="rounded-full bg-indigo-100 p-3 text-indigo-600">
              <FiUserCheck size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Students</p>
              <h2 className="text-3xl font-bold text-gray-800">320</h2>
            </div>
            <div className="rounded-full bg-green-100 p-3 text-green-600">
              <FiUsers size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Courses</p>
              <h2 className="text-3xl font-bold text-gray-800">18</h2>
            </div>
            <div className="rounded-full bg-yellow-100 p-3 text-yellow-600">
              <FiBookOpen size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Growth</p>
              <h2 className="text-3xl font-bold text-gray-800">+24%</h2>
            </div>
            <div className="rounded-full bg-purple-100 p-3 text-purple-600">
              <FiTrendingUp size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="mt-10 rounded-2xl bg-white p-6 shadow">
        <h2 className="mb-4 text-lg font-semibold text-gray-800">
          Recent Activity
        </h2>

        <ul className="space-y-3 text-gray-600">
          <li>✅ New teacher added</li>
          <li>📚 New course created</li>
          <li>👨‍🎓 15 students enrolled</li>
        </ul>
      </div>
    </div>
  );
}
