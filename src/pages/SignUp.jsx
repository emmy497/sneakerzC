import React, { useState, useContext } from "react";
import { toast } from "react-toastify";
import api from "../assets/api";
import { Navigate, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../Component/contexts/AuthContext";

const SignUp = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const { login } = useContext(AuthContext);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/auth/signup", formData);

      //auto-login after successful signup
      const loginRes = await api.post("/auth/login", {
        email: formData.email,
        password: formData.password,
      });
      const { token, user } = loginRes.data;

      if (token) {
        login({ token, user });
        toast.success("Account created successfully");
        navigate("/");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-6">Sign up</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Name (optional)
          </label>
          <input
            name="name"
            type="text"
            onChange={handleChange}
            autoComplete="name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Email
          </label>
          <input
            name="email"
            type="email"
            onChange={handleChange}
            required
            autoComplete="email"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500"
          />
        </div>
        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Password (min 6 characters)
          </label>
          <input
            name="password"
            type="password"
            onChange={handleChange}
            required
            minLength={6}
            autoComplete="new-password"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500"
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-bold py-3 rounded-xl transition"
        >
          {submitting ? "Creating account…" : "Sign up"}
        </button>
      </form>
      <p className="mt-4 text-center text-gray-600">
        Already have an account?{" "}
        <NavLink
          to="/login"
          className="text-orange-500 font-medium hover:underline"
        >
          Log in
        </NavLink>
      </p>
    </div>
  );
};

export default SignUp;
