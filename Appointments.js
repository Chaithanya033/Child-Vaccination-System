import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function Appointments() {
  const [appointments, setAppointments] = useState({
    upcoming: [],
    completed: []
  });

  useEffect(() => {
    API.get("my-appointments/")
      .then(res => setAppointments(res.data));
  }, []);

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6">
          <h2 className="text-xl font-bold mb-4">Upcoming</h2>

          {appointments.upcoming.map(a => (
            <div key={a.id} className="bg-yellow-100 p-3 mb-2">
              <p>Child: {a.child_name}</p>
              <p>Hospital: {a.hospital_name}</p>
              <p>Vaccine: {a.vaccine_name}</p>
              <p>Date: {a.date}</p>
              <p>Status: {a.status}</p>
            </div>
          ))}

          <h2 className="text-xl font-bold mt-6 mb-4">Completed</h2>

          {appointments.completed.map(a => (
            <div key={a.id} className="bg-green-100 p-3 mb-2">
               <p>Child: {a.child_name}</p>
              <p>Hospital: {a.hospital_name || "Hospital #" + a.hospital}</p>
              <p>Vaccine: {a.vaccine_name}</p>
              <p>Date: {a.date}</p>
              <p>Status: {a.status}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}