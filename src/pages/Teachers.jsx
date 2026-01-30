// src/pages/admin/Teachers.jsx
import { FiUserPlus, FiEdit, FiTrash2 } from "react-icons/fi";

export default function Teachers() {
  const teachers = [
    { id: 1, name: "John Doe", subject: "Math" },
    { id: 2, name: "Jane Smith", subject: "Physics" },
    { id: 3, name: "Alice Johnson", subject: "Chemistry" },
  ];

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Teachers</h2>
        <button className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 transition">
          <FiUserPlus /> Add Teacher
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full min-w-[600px] divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">ID</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Name</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Subject</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {teachers.map((t) => (
              <tr key={t.id}>
                <td className="px-6 py-4 text-gray-700">{t.id}</td>
                <td className="px-6 py-4 text-gray-700">{t.name}</td>
                <td className="px-6 py-4 text-gray-700">{t.subject}</td>
                <td className="px-6 py-4 flex gap-2">
                  <button className="text-blue-500 hover:text-blue-700">
                    <FiEdit />
                  </button>
                  <button className="text-red-500 hover:text-red-700">
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
