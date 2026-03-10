
import { Link } from "react-router-dom";
import { register } from "../api/api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const RegisterUser = () => {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("intern"); // intern or admin
  const navigate = useNavigate();

  const handle_register=async()=>{
    const res = await register({username,email,password,role})
    if(res?.data?.success){
        alert("user add successfully")
        navigate("/login");

    }else{
        alert("Not add user")
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Register Now</h2>
        
        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full mb-4 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="password"
          placeholder="Enter your Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full mb-6 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="intern">Intern</option>
          <option value="admin">Admin</option>
        </select>

        <button
          onClick={handle_register}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded transition"
        >
          Register
        </button>
      <div className="mt-4 text-center">
        <Link to="/login" className="text-blue-500 hover:underline">
          Already have an account? Login
        </Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterUser;