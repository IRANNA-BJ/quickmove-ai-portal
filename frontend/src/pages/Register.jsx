import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import authAPI from "../api/authApi";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      await authAPI.post("/register", formData);
      setSuccess(true);
      // Redirect to login after short delay
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Registration Failed"
      );
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form
        onSubmit={handleRegister}
        className="bg-white shadow-xl rounded-xl p-8 w-[450px]"
      >
        <h1 className="text-3xl font-bold text-center mb-2">
          QuickMove AI
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Create your account
        </p>

        {success && (
          <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-4 text-center">
            ✅ Account created! Redirecting to login…
          </div>
        )}

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <label className="font-medium block mb-2">
          Name
        </label>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full mb-4"
          required
        />

        <label className="font-medium block mb-2">
          Email
        </label>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full mb-4"
          required
        />

        <label className="font-medium block mb-2">
          Password
        </label>

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full mb-4"
          required
        />

        <label className="font-medium block mb-2">
          Role
        </label>

        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full mb-6"
        >
          <option value="customer">
            Customer
          </option>

          <option value="operations">
            Operations
          </option>

          <option value="admin">
            Admin
          </option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
        >
          {loading
            ? "Creating Account..."
            : "Register"}
        </button>

        <p className="text-center mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 font-semibold"
          >
            Login
          </Link>
        </p>

      </form>

    </div>
  );
}

export default Register;