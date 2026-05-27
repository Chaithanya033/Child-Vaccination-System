import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [data, setData] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("login/", data);

      localStorage.setItem("token", res.data.access);

      // check if admin
      const me = await API.get("me/");
      const role = me.data.role;

      localStorage.setItem("role", role);

      if (me.data.role === "admin") {
        navigate("/admin");
      } 
      else if (me.data.role === "hospital") {
        navigate("/hospital");
      } 
      else {
        navigate("/dashboard");
      }
    }catch {
      alert("Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl font-bold mb-4">Admin Login</h2>

        <input
          placeholder="Username"
          className="w-full p-2 border mb-3"
          onChange={e => setData({ ...data, username: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border mb-3"
          onChange={e => setData({ ...data, password: e.target.value })}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-black text-white p-2"
        >
          Login
        </button>
      </div>
    </div>
  );
}