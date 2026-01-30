// src/pages/admin/StudentDetail.jsx
import { useParams, Link } from "react-router-dom";

export default function StudentDetail() {
  const { id } = useParams();

  // static example data (API bilan ham ulash mumkin)
  const students = [
    { id: 1, name: "Michael Brown", class: "10-A", age: 16, email: "michael@example.com" },
    { id: 2, name: "Emily Davis", class: "9-B", age: 15, email: "emily@example.com" },
    { id: 3, name: "Sophia Wilson", class: "11-C", age: 17, email: "sophia@example.com" },
  ];

  const student = students.find((s) => s.id === parseInt(id));

  

  return (
    <div className="p-6">
      <Link
        to="/admin/students"
        className="mb-4 inline-block text-indigo-600 hover:underline"
      >
        ← Back to Students
      </Link>

      <div className="rounded-2xl bg-white p-6 shadow max-w-md">
        <h2 className="mb-4 text-2xl font-bold text-gray-800">
          {student.name}
        </h2>
        <p className="mb-2 text-gray-600"><strong>Class:</strong> {student.class}</p>
        <p className="mb-2 text-gray-600"><strong>Age:</strong> {student.age}</p>
        <p className="mb-2 text-gray-600"><strong>Email:</strong> {student.email}</p>
      </div>
    </div>
    
  );
}
