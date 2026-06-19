import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      if (!email || !password) {
        alert("Please enter email and password");
        return;
      }

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      const { token, user } = response.data;

      console.log("Selected Role:", role);
      console.log("Database Role:", user.role);

      if (user.role !== role) {
        alert(
          `Account role is ${user.role}. Please select correct role.`
        );
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("role", user.role);
      localStorage.setItem("isLoggedIn", "true");

      alert("Login Successful");

      if (user.role === "customer") {
        navigate("/customer-dashboard");
      } else if (user.role === "provider") {
        navigate("/provider-dashboard");
      } else if (user.role === "admin") {
        navigate("/admin-dashboard");
      }

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );
    }
  };

  return (
    <div className="flex justify-center mt-20">
      <div className="w-96 border p-5 rounded shadow bg-white">

        <h2 className="text-2xl font-bold mb-4 text-center">
          Login
        </h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border w-full p-2 mb-3 rounded"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border w-full p-2 mb-3 rounded"
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border w-full p-2 mb-3 rounded"
        >
          <option value="customer">Customer</option>
          <option value="provider">Service Provider</option>
          <option value="admin">Admin</option>
        </select>

        <button
          onClick={handleLogin}
          className="bg-blue-600 text-white w-full p-2 rounded hover:bg-blue-700"
        >
          Login
        </button>

        <p className="mt-3 text-center">
          New User?{" "}
          <span
            className="text-blue-600 cursor-pointer"
            onClick={() => navigate("/register")}
          >
            Register Here
          </span>
        </p>

      </div>
    </div>
  );
}

export default Login;