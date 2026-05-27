import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function BookAppointment() {
  const { id } = useParams();

  const [date, setDate] = useState("");
  const [hospitals, setHospitals] = useState([]);
  const [vaccines, setVaccines] = useState([]);

  const [selectedHospital, setSelectedHospital] = useState("");
  const [selectedVaccine, setSelectedVaccine] = useState("");

  // ✅ Fetch hospitals
  useEffect(() => {
    API.get("hospitals/")
      .then(res => setHospitals(res.data))
      .catch(() => alert("Failed to load hospitals"));
  }, []);

  // ✅ Fetch vaccines
  useEffect(() => {
    API.get("vaccines/")   // ⚠️ make sure this API exists
      .then(res => setVaccines(res.data))
      .catch(() => alert("Failed to load vaccines"));
  }, []);

  // ✅ Book appointment
  const handleBook = async () => {
    if (!selectedHospital || !selectedVaccine || !date) {
      alert("Select hospital, vaccine and date");
      return;
    }

    try {
      await API.post("book-appointment/", {
        child: Number(id),
        hospital: Number(selectedHospital),
        vaccine: Number(selectedVaccine),   // ✅ IMPORTANT
        date: date
      });

      alert("Appointment Booked Successfully");
      window.location.href = "/appointments";

    } catch (err) {
      console.log(err.response?.data);
      alert("Booking failed");
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6 max-w-md mx-auto bg-white rounded shadow mt-10">
          <h2 className="text-xl font-bold mb-4">Book Appointment</h2>

          {/* ✅ Hospital */}
          <select
            className="w-full p-2 border mb-3"
            value={selectedHospital}
            onChange={(e) => setSelectedHospital(e.target.value)}
          >
            <option value="">Select Hospital</option>
            {hospitals.map(h => (
              <option key={h.id} value={h.id}>
                {h.name || h.username}
              </option>
            ))}
          </select>

          {/* ✅ Vaccine */}
          <select
            className="w-full p-2 border mb-3"
            value={selectedVaccine}
            onChange={(e) => setSelectedVaccine(e.target.value)}
          >
            <option value="">Select Vaccine</option>
            {vaccines.map(v => (
              <option key={v.id} value={v.id}>
                {v.vaccine_name}
              </option>
            ))}
          </select>

          {/* ✅ Date */}
          <input
            type="date"
            className="w-full p-2 border mb-4"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          {/* ✅ Button */}
          <button
            onClick={handleBook}
            className="w-full bg-green-500 text-white p-2 rounded"
          >
            Confirm Booking
          </button>
        </div>
      </div>
    </div>
  );
}