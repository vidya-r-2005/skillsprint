import { useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../services/api";

function Signup() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await API.post(
        "/auth/register",
        formData
      );

      console.log("Registration success");
      alert("Registration Successful");

      navigate("/login");

      } catch (error) {
        console.log(error);
        alert("Registration failed");
      }
  };
  return (
  <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
    <div className="bg-slate-800 p-8 rounded-2xl shadow-xl w-full max-w-md">

      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white">
          🚀 SkillSprint
        </h1>
        <p className="text-slate-400 mt-2">
          Build consistency every day
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-slate-700 text-white border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-slate-700 text-white border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-slate-700 text-white border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
        >
          Create Account
        </button>

      </form>

      <p className="text-center text-slate-400 mt-6">
        Already have an account?{" "}
        <a
          href="/login"
          className="text-blue-400 hover:text-blue-300"
        >
          Login
        </a>
      </p>

    </div>
  </div>
);
  
}

export default Signup;