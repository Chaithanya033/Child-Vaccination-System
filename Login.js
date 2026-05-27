import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [data, setData] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = async () => {
  try {
    console.log("Sending login request...", data); // ✅

    const res = await API.post("login/", data);

    console.log("Login success:", res.data); // ✅

    localStorage.setItem("token", res.data.access);

    const userRes = await API.get("me/");
    console.log("User data:", userRes.data); // ✅

    const role = userRes.data.role;
    localStorage.setItem("role", role);

    if (role === "parent") navigate("/dashboard");
    else if (role === "hospital") navigate("/hospital");

  } catch (err) {
    console.log("FULL ERROR:", err); // ✅ VERY IMPORTANT
    console.log("ERROR DATA:", err.response?.data); // ✅
    alert("Login failed");
  }
};

  return (
  <div
    className="min-h-screen bg-cover bg-center flex items-center justify-center"
    style={{
      backgroundImage:
         "url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1470&auto=format&fit=crop')"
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
          Smart Healthcare Management for Children
        </p>
      </div>

      {/* Login Card */}
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-96 mx-auto">

        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Login
        </h2>

        <input
          placeholder="Username"
          className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={e => setData({ ...data, username: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={e => setData({ ...data, password: e.target.value })}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
        >
          Login
        </button>

        <p className="text-center text-sm text-gray-500 mt-4">
          New User?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-blue-600 cursor-pointer hover:underline"
          >
            Create Account
          </span>
        </p>

      </div>
    </div>
  </div>
);
}