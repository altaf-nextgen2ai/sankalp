import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  Shield,
  Lock,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";
import axiosInstance from "../utils/axiosInstance";

const roles = [
  { label: "User", value: "user" },
  { label: "Agent", value: "agent" },
  { label: "Sponsorer", value: "sponsorer" },
  { label: "Employee", value: "employee" },
  { label: "Admin", value: "admin" },
];

const AdminCreateUserProfile = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      setLoading(true);
      const { data } = await axiosInstance.post(
        "/user/admin-create-user",
        formData
      );
      if (data.success) {
        setSuccess("User created successfully & credentials sent via email");
        setFormData({ name: "", email: "", phone: "", role: "", password: "" });
      }
    } catch (err) {
      const message = err?.response?.data?.message;
      console.log(message);
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full bg-white border border-slate-200 rounded-2xl p-8 shadow-xl"
      >
        <h2 className="text-2xl font-semibold text-slate-800 mb-6 text-center">
          Create User Account
        </h2>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-600 text-sm border border-red-200">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 rounded-lg bg-green-50 text-green-600 text-sm border border-green-200">
            {success}
          </div>
        )}

        {/* Name */}
        <div className="mb-4">
          <label className="text-sm font-medium text-slate-600">
            Full Name
          </label>
          <div className="relative mt-1">
            <User className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="John Doe"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white text-slate-800 border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="text-sm font-medium text-slate-600">
            Email Address
          </label>
          <div className="relative mt-1">
            <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="user@email.com"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white text-slate-800 border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
        </div>

        {/* Phone */}
        <div className="mb-4">
          <label className="text-sm font-medium text-slate-600">
            Phone Number
          </label>
          <div className="relative mt-1">
            <Phone className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="9876543210"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white text-slate-800 border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
        </div>

        {/* Role */}
        <div className="mb-4">
          <label className="text-sm font-medium text-slate-600">Role</label>
          <div className="relative mt-1">
            <Shield className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white text-slate-800 border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="">Select Role</option>
              {roles.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="text-sm font-medium text-slate-600">Password</label>
          <div className="relative mt-1">
            <Lock className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="••••••••"
              className="w-full pl-10 pr-12 py-2.5 rounded-lg bg-white text-slate-800 border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:opacity-90 transition-all disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin h-5 w-5" /> Creating...
            </>
          ) : (
            "Create User"
          )}
        </button>
      </form>
    </div>
  );
};

export default AdminCreateUserProfile;
