import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [children, setChildren] = useState([]);
  const [records, setRecords] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [urgent, setUrgent] = useState([]);
  const [appointments, setAppointments] = useState({});

  useEffect(() => {
    API.get("children/").then(res => setChildren(res.data));
    API.get("my-appointments/").then(res => setAppointments(res.data));
    API.get("records/").then(res => setRecords(res.data));

    API.get("upcoming/").then(res => {
      setUpcoming(res.data);

      const today = new Date();
      const urgentVaccines = res.data.filter(v => {
        const due = new Date(v.due_date);
        const diff = (due - today) / (1000 * 60 * 60 * 24);
        return diff <= 7;
    });
    setUrgent(urgentVaccines);
  });
  }, []);

  return (
    <div className="flex">
      
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 bg-gray-100 min-h-screen">
        
        <Navbar />

        <div className="p-6">

          {/* Cards */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-4 rounded shadow">
              <h3>Total Children</h3>
              <p className="text-2xl font-bold">{children.length}</p>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <h3>Upcoming</h3>
              <p className="text-2xl font-bold">{appointments.upcoming?.length || 0}</p>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <h3>Completed</h3>
              <p className="text-2xl font-bold">{appointments.completed?.length || 0}</p>
            </div>
          </div>

          {/* Children */}
          <h2 className="text-xl font-bold mb-2">Children</h2>
          <div className="grid grid-cols-3 gap-4 mb-6">
            {children.map(c => (
  <div key={c.id} className="bg-white p-4 rounded shadow">
    <p className="font-bold">{c.name}</p>
    <p>{c.date_of_birth}</p>

    <button
      onClick={() => window.location.href = `/book/${c.id}`}
      className="mt-2 bg-green-500 text-white px-3 py-1 rounded"
    >
      Book Appointment
    </button>
  </div>
))}
          </div>
           

            {urgent.length > 0 && (
            <div className ="bg-red-300 text-black p-4 rounded shadow w-96 mb-4"> 
              {urgent.length} Vaccines(s) Due Soon!
              </div>

          )}

          <h2 className="text-xl font-bold mt-6 mb-2">Upcoming Vaccines</h2>
          <div className="flex flex-col gap-3 mb-6">
          {upcoming.map(r => (
          <div key={r.id} className={`p-4 rounded shadow w-96 ${urgent.find(u => u.id === r.id)? "bg-yellow-200" : "bg-yellow-100"}`} >
          <p><b>Child: {r.child.name}</b></p>
          <p>Vaccine: {r.vaccine.vaccine_name}</p>
          <p>Due: {r.due_date}</p>
          </div>
))}
           </div>           
           <h2 className="text-xl font-bold mt-6 mb-2">All Vaccination Records </h2>

            {records.map(r => (
           <div key={r.id} className="bg-white p-3 mb-2 rounded shadow">
           <p><b>{r.child.name}</b></p>
           <p>Vaccine Name: {r.vaccine.vaccine_name}</p>
           <p>Due Date: {r.due_date}</p>
           <p>Status: {r.status}</p>
          </div>
))}


          {/* Appointments */}
          <h2 className="text-xl font-bold mb-2">Appointments</h2>
          <div className="grid grid-cols-2 gap-4">
            {appointments.upcoming?.map(a => (
              <div key={a.id} className="bg-yellow-100 p-4 rounded">
                <p>Date: {a.date}</p>
                <p>Status: {a.status}</p>
                <p>Hospital: {a.hospital_name}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}