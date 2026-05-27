import { useState } from "react";
import API from "../services/api"; 
import { useNavigate } from "react-router-dom";


export default function Register() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    name: "",
    username: "",
    password: "",
    email: "",
    role: "parent"
  });

  const handleRegister = async () => {
  try {
    localStorage.removeItem("token"); // ✅ only remove token

    await API.post("register/", data);

    alert("Registered successfully");
  } catch (err) {
    alert("Registration failed");
    console.log(err.response?.data);
  }
};

return (
  <div
    className="min-h-screen bg-cover bg-center flex items-center justify-center"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1628771065518-0d82f1938462?q=80&w=1470&auto=format&fit=crop')"
    }}
  >
    {/* Dark Overlay */}
    <div className="absolute inset-0 bg-black bg-opacity-50"></div>

    {/* Main Content */}
    <div className="relative z-10 w-full">

      {/* Heading */}
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold text-white">
          Child Vaccination System
        </h1>

        <p className="text-gray-200 mt-3 text-lg">
          Secure Registration for Parents & Hospitals
        </p>
      </div>

      {/* Register Card */}
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-96 mx-auto">

        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Create Account
        </h2>

        {/* Name */}
        <input
          type="text"
          placeholder="Full Name"
          className="w-full mb-4 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={e => setData({ ...data, name: e.target.value })}
        />

        {/* Username */}
        <input
          type="text"
          placeholder="Username"
          className="w-full mb-4 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={e => setData({ ...data, username: e.target.value })}
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={e => setData({ ...data, email: e.target.value })}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={e => setData({ ...data, password: e.target.value })}
        />

        {/* Role */}
        <select
          className="w-full mb-6 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={e => setData({ ...data, role: e.target.value })}
        >
          <option value="parent">Parent</option>
          <option value="hospital">Hospital</option>
        </select>

        {/* Button */}
        <button
          onClick={handleRegister}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition duration-300"
        >
          Register
        </button>

        <p className="text-sm text-center mt-4 text-gray-500">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/")}
            className="text-blue-600 cursor-pointer hover:underline"
          >
            Back to Login
          </span>
        </p>

      </div>
    </div>
  </div>
);
}