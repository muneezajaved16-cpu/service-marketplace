import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {
    try {
      if (!user.name || !user.email || !user.password) {
        alert("Please fill all fields");
        return;
      }

      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        user
      );

      alert(response.data.message);

      navigate("/");
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Registration Failed"
      );
    }
  };

  return (
    <div className="flex justify-center mt-20">
      <div className="w-96 border p-5 rounded shadow bg-white">

        <h2 className="text-2xl font-bold mb-4 text-center">
          Register
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={user.name}
          onChange={handleChange}
          className="border w-full p-2 mb-3 rounded"
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={user.email}
          onChange={handleChange}
          className="border w-full p-2 mb-3 rounded"
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={user.password}
          onChange={handleChange}
          className="border w-full p-2 mb-3 rounded"
        />

        <select
          name="role"
          value={user.role}
          onChange={handleChange}
          className="border w-full p-2 mb-3 rounded"
        >
          <option value="customer">Customer</option>
          <option value="provider">Service Provider</option>
          <option value="admin">Admin</option>
        </select>

        <button
          onClick={handleRegister}
          className="bg-green-600 text-white w-full p-2 rounded"
        >
          Register
        </button>

      </div>
    </div>
  );
}

export default Register;