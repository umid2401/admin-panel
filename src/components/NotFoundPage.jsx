// src/pages/NotFoundPage.jsx
import { FiAlertTriangle, FiArrowLeft } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl">
        <FiAlertTriangle className="mx-auto mb-4 text-5xl text-indigo-600" />

        <h1 className="mb-2 text-5xl font-bold text-gray-800">404</h1>
        <p className="mb-6 text-gray-500">
          Kechirasiz, sahifa topilmadi
        </p>

        <Link
          to="/admin/teachers"
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2 font-medium text-white transition hover:bg-indigo-700"
        >
          <FiArrowLeft />
          Admin Panelga qaytish
        </Link>
      </div>
    </div>
  );
}
