import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthBackground from "../../components/shared/AuthBackground";
import Logo from "../../../public/img/sankalps.png";
import { useAuth } from "../../context/AuthContext";
import { User, Briefcase, Users } from "lucide-react";
import { Eye, EyeOff } from "lucide-react";

const roles = [
  {
    id: "user",
    label: "User",
    desc: "Buy & explore products",
    icon: User,
  },
  {
    id: "agent",
    label: "Agent",
    desc: "Sell & earn commission",
    icon: Briefcase,
  },
  {
    id: "sponsorer",
    label: "Sponsorer",
    desc: "Build & manage network",
    icon: Users,
  },
];

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    role: "user",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const referralCode = queryParams.get("ref");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("पासवर्ड मेल नहीं खाते।");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result = await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        phone: formData.phone,
        role: formData.role,
        ref: referralCode,
      });

      if (result.success) {
        setSuccess("साइन अप सफल! अब आप लॉग इन कर सकते हैं।");
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        setError(result.message);
      }
    } catch (err) {
      console.log(err.message);
      setError("साइन अप में त्रुटि। कृपया पुनः प्रयास करें।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <AuthBackground />

      <div className="relative z-10 w-full max-w-6xl p-6">
        <div className="auth-card grid grid-cols-1 md:grid-cols-2 gap-0 overflow-hidden rounded-2xl shadow-2xl">
          {/* Marketing / Poster side */}
          <div
            className="hidden md:flex flex-col justify-center px-8 py-12 relative overflow-hidden opacity-80"
            aria-hidden={false}
            role="region"
            style={{
              backgroundImage: `url('/img/poster5.png')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-black/45" aria-hidden="true" />
            <div className="relative z-10 text-white">
              <h3 className="text-3xl font-extrabold mb-4">Join us</h3>
              <p className="mb-6 opacity-90">
                Create your account to start selling and grow your business.
              </p>
              <ul className="space-y-2 opacity-95">
                <li>• Easy product onboarding</li>
                <li>• Secure checkout</li>
                <li>• Insights & analytics</li>
              </ul>
            </div>
          </div>

          {/* Form side */}
          <div className="px-6 py-8 bg-white/95 backdrop-blur-md">
            <div className="mb-6 text-center">
              <img src={Logo} alt="Logo" className="mx-auto mb-3 h-24 w-auto" />
              <h2 className="text-xl font-bold text-gray-900">साइन अप</h2>
              <p className="text-sm text-gray-600 mt-1">अपना खाता बनाएँ</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              {success && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                  {success}
                </div>
              )}

              {/* Name */}
              <div>
                <label
                  className="block text-sm font-medium text-gray-700 mb-2"
                  htmlFor="name"
                >
                  नाम
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label
                  className="block text-sm font-medium text-gray-700 mb-2"
                  htmlFor="email"
                >
                  ईमेल
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  className="block text-sm font-medium text-gray-700 mb-2"
                  htmlFor="phone"
                >
                  फोन (वैकल्पिक)
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  className="block text-sm font-medium text-gray-700 mb-2"
                  htmlFor="password"
                >
                  पासवर्ड
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-orange-600"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  className="block text-sm font-medium text-gray-700 mb-2"
                  htmlFor="confirmPassword"
                >
                  पासवर्ड पुष्टि करें
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-orange-600"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>
              </div>

              {/* Role Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  भूमिका चुनें
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {roles.map((role) => {
                    const Icon = role.icon;
                    const isActive = formData.role === role.id;
                    return (
                      <button
                        type="button"
                        key={role.id}
                        onClick={() =>
                          setFormData((prev) => ({ ...prev, role: role.id }))
                        }
                        className={`border rounded-xl p-4 transition-all duration-200 text-center ${
                          isActive
                            ? "border-orange-600 bg-orange-50 ring-2 ring-orange-500"
                            : "border-gray-200 hover:border-orange-400"
                        }`}
                      >
                        <div
                          className={`mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg ${
                            isActive
                              ? "bg-orange-600 text-white"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          <Icon size={20} />
                        </div>
                        <h4 className="font-semibold text-gray-900 text-sm">
                          {role.label}
                        </h4>
                        <p className="mt-1 text-xs text-gray-600 leading-snug">
                          {role.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-orange-700 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "साइन अप हो रहा है..." : "साइन अप करें"}
              </button>
            </form>

            <p className="mt-4 text-center text-gray-600">
              पहले से खाता है?{" "}
              <Link to="/login" className="text-orange-600 hover:underline">
                लॉगिन करें
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
