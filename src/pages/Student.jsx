import { Link } from "react-router-dom";
import { FiUserPlus, FiEdit, FiTrash2 } from "react-icons/fi";

export default function Students() {
  const students = [
    { id: 1, name: "Michael Brown", class: "10-A", age: 16, email: "michael@example.com" },
    { id: 2, name: "Emily Davis", class: "9-B", age: 15, email: "emily@example.com" },
    { id: 3, name: "Sophia Wilson", class: "11-C", age: 17, email: "sophia@example.com" },
  ];

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Students</h2>
        <button className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700 transition">
          <FiUserPlus /> Add Student
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full min-w-[600px] divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">ID</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Name</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Class</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {students.map((s) => (
              <tr
                key={s.id}
                className="cursor-pointer hover:bg-gray-100 transition"
              >
                <td className="px-6 py-4 text-gray-700">{s.id}</td>
                <td className="px-6 py-4 text-gray-700">
                  <Link to={`/admin/students/${s.id}`} className="hover:underline">
                    {s.name}
                  </Link>
                </td>
                <td className="px-6 py-4 text-gray-700">{s.class}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
