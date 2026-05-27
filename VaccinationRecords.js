import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function VaccinationRecords() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    API.get("records/")
      .then(res => setRecords(res.data))
      .catch(() => alert("Failed to load records"));
  }, []);

  const markCompleted = async (id) => {
    try {
      await API.put(`complete/${id}/`);
      alert("Marked as completed");

      // refresh data
      API.get("records/").then(res => setRecords(res.data));
    } catch {
      alert("Error updating");
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6">
          <h2 className="text-xl font-bold mb-4">Vaccination Records</h2>

          {records.map(r => (
            <div key={r.id} className="bg-white p-4 mb-3 rounded shadow">
              <p><b>Child:</b> {r.child.name}</p>
              <p><b>Vaccine:</b> {r.vaccine.vaccine_name}</p>
              <p><b>Due Date:</b> {r.due_date}</p>
              <p><b>Status:</b> {r.status}</p>

              {r.status === "pending" && (
                <button
                  onClick={() => markCompleted(r.id)}
                  className="mt-2 bg-green-500 text-white px-3 py-1 rounded"
                >
                  Mark Completed
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}