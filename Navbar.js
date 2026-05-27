import { useEffect, useState } from "react";
import API from "../services/api";

export default function Navbar() {
  const [user, setUser] = useState({});
  const role = localStorage.getItem("role");

  useEffect(() => {
    API.get("me/")
      .then(res => setUser(res.data))
      .catch(() => console.log("Failed to load user"));
  }, []);

  return (
    <div className="bg-white shadow p-4 flex justify-between items-center">

      {/*  LEFT SIDE */}
      <div>
        {role === "hospital" || role === "parent" ? (
  <div>
    <h2 className="text-2xl font-bold text-blue-600">
      {(user.name || user.username)?.toUpperCase()}
    </h2>

    <p className="text-gray-500 text-sm capitalize">
      {role} Dashboard
    </p>
  </div>
) : (
  <h2 className="text-xl font-bold">Admin Dashboard</h2>
)}
      </div>

      {/*  RIGHT SIDE */}
      <button
        className="bg-red-500 text-white px-4 py-1 rounded"
        onClick={() => {
          localStorage.removeItem("token");
          localStorage.removeItem("role");
          window.location.href = "/";
        }}
      >
        Logout
      </button>
    </div>
  );
}