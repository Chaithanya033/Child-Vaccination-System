import { Navigate, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  return (
    <div className="w-64 h-100 bg-blue-600 text-white p-5">
      <h2 className="text-2xl font-bold mb-6">Vaccine App</h2>

      <ul className="space-y-4">
        
        {/* Dashboard (for all users) */}
        <li
        onClick={() => {
        if (role === "parent") navigate("/dashboard");
        else if (role === "hospital") navigate("/hospital");
        }}
          className="hover:bg-blue-500 p-2 rounded cursor-pointer"
        >
          Dashboard
        </li> 

        {/* Parent Only */}
        {role === "parent" && (
          <li
            onClick={() => navigate("/add-child")}
            className="hover:bg-blue-500 p-2 rounded cursor-pointer"
          >
            Add Child
          </li>
        )}

        {role === "parent" && (
          <li
            onClick={() => navigate("/appointments")}
            className="hover:bg-blue-500 p-2 rounded cursor-pointer"
          >
            Appointments
          </li>
        )}

        {/* Hospital Only */}
        {role === "hospital" && (
          <li
            onClick={() => navigate("/hospital")}
            className="hover:bg-blue-500 p-2 rounded cursor-pointer"
          >
          </li>
        )}


      </ul>
    </div>
  );
}