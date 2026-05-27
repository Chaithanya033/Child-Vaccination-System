import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [children, setChildren] = useState([]);
  const [report, setReport] = useState({});

  useEffect(() => {
    loadData();

    // check admin access
    API.get("me/").then(res => {
      if (res.data.role !== "admin") {
        alert("Access denied");
        window.location.href = "/";
      }
    });
  }, []);

  const loadData = () => {
    API.get("admin/users/").then(res => setUsers(res.data));
    API.get("admin/appointments/").then(res => setAppointments(res.data));
    API.get("admin/children/").then(res => setChildren(res.data));
    API.get("admin/report/").then(res => setReport(res.data));
  };

  const approveHospital = async (id) => {
    try {
      await API.put(`admin/approve-hospital/${id}/`);
      alert("Hospital Approved");
      loadData(); // ✅ refresh without reload
    } catch {
      alert("Failed to approve");
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6">

          {/*  REPORT CARDS */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-4 rounded shadow text-center">
              <h3>Total Children</h3>
              <p className="text-2xl font-bold">{report.total_children || 0}</p>
            </div>

            <div className="bg-white p-4 rounded shadow text-center">
              <h3>Vaccinated</h3>
              <p className="text-2xl font-bold text-green-600">
                {report.vaccinated || 0}
              </p>
            </div>

            <div className="bg-white p-4 rounded shadow text-center">
              <h3>Pending</h3>
              <p className="text-2xl font-bold text-yellow-600">
                {report.pending || 0}
              </p>
            </div>
          </div>

          {/*  PENDING HOSPITALS */}
          <h2 className="text-xl font-bold mb-3">Pending Hospitals</h2>

          {users.filter(u => u.role === "hospital" && !u.approved).length === 0 && (
            <p className="text-gray-500 mb-4">No pending hospitals</p>
          )}

          {users
            .filter(u => u.role === "hospital" && !u.approved)
            .map(u => (
              <div key={u.id} className="bg-yellow-100 p-3 mb-2 rounded shadow flex justify-between items-center">
                <p>{u.username}</p>

                <button
                  onClick={() => approveHospital(u.id)}
                  className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                >
                  Approve
                </button>
              </div>
            ))}

          {/*  ALL APPOINTMENTS */}
          <h2 className="text-xl font-bold mt-6 mb-3">Appointments</h2>

          {appointments.length === 0 && (
            <p className="text-gray-500">No appointments found</p>
          )}

          {appointments.map(a => (
            <div key={a.id} className="bg-white p-4 mb-3 rounded shadow">

              <p className="font-bold text-lg">{a.child_name}</p>

              <p className="text-gray-700">
                Hospital: {a.hospital_name}
              </p>

              <p className="text-gray-600">
                Date: {new Date(a.date).toLocaleDateString()}
              </p>

              <p className={
                a.status === "completed"
                  ? "text-green-600 font-semibold"
                  : "text-yellow-600 font-semibold"
              }>
                Status: {a.status}
              </p>

            </div>
          ))}

          {/*  CHILDREN */}
          <h2 className="text-xl font-bold mt-6 mb-3">Children</h2>

          {children.map(c => (
            <div key={c.id} className="bg-white p-3 mb-2 rounded shadow">
              <p className="font-bold">{c.name}</p>
              <p className="text-gray-600">
                DOB: {new Date(c.date_of_birth).toLocaleDateString()}
              </p>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}