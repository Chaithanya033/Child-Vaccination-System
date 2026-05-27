import { useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function AddChild() {
  const [form, setForm] = useState({
    name: "",
    date_of_birth: "",
    parent_name: "",
    phone: ""
  });

 const handleSubmit = async () => {
  try {
    await API.post("add-child/", form);
    alert("Child Added");
  } catch (err) {
    alert("Error adding child");
    console.log(err.response?.data);
  }
};

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6 max-w-md mx-auto bg-white rounded shadow mt-10">
          <h2 className="text-xl font-bold mb-4">Add Child</h2>

          <input
            placeholder="Name"
            className="w-full p-2 border mb-3"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            type="date"
            className="w-full p-2 border mb-3"
            onChange={(e) => setForm({ ...form, date_of_birth: e.target.value })}
          />

          <input
            placeholder="Parent Name"
            className="w-full p-2 border mb-3"
            onChange={(e) => setForm({ ...form, parent_name: e.target.value })}
          />

          <input
            placeholder="Phone"
            className="w-full p-2 border mb-3"
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />

          <button
            onClick={handleSubmit}
            className="w-full bg-blue-500 text-white p-2 rounded"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}