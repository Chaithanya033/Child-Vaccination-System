import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function Hospital() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    API.get("hospital-appointments/")
      .then(res => setAppointments(res.data));
  }, []);

  const updateStatus = async (id) => {
  await API.put(`update-appointment/${id}/`, { status: "completed" });

  alert("Updated");

  // ✅ refresh data
  API.get("hospital-appointments/")
    .then(res => setAppointments(res.data));
};

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6">
          {/* ✅ Summary Cards */}
<div className="grid grid-cols-3 gap-4 mb-6">

  <div className="bg-white p-4 rounded shadow">
    <h3>Total</h3>
    <p className="text-2xl font-bold">{appointments.length}</p>
  </div>

  <div className="bg-white p-4 rounded shadow">
    <h3>Pending</h3>
    <p className="text-2xl font-bold">
      {appointments.filter(a => a.status === "pending").length}
    </p>
  </div>

  <div className="bg-white p-4 rounded shadow">
    <h3>Completed</h3>
    <p className="text-2xl font-bold">
      {appointments.filter(a => a.status === "completed").length}
    </p>
  </div>

</div>

          {/*  Pending */}
          <h2 className="text-xl font-bold mb-3">Pending Appointments</h2>
       {appointments.filter(a => a.status === "pending").map(a => (
  <div key={a.id} className="bg-yellow-100 p-4 mb-3 rounded shadow">
    <p className="font-bold">{a.child_name}</p>
    <p>Vaccine: {a.vaccine_name}</p>
    <p>Date: {a.date}</p>

    <button
      onClick={() => updateStatus(a.id)}
      className="mt-2 bg-green-500 text-white px-3 py-1 rounded"
    >
      Mark Completed
    </button>
  </div>
))}

{/* ✅ Completed */}
<h2 className="text-xl font-bold mt-6 mb-3">Completed</h2>

{appointments.filter(a => a.status === "completed").map(a => (
  <div key={a.id} className="bg-green-100 p-4 mb-3 rounded shadow">
    <p className="font-bold">{a.child_name}</p>
    <p>Vaccine: {a.vaccine_name}</p>
    <p>Date: {a.date}</p>
  </div>
))}
        </div>
      </div>
    </div>
  );
}