import { useState } from "react";
import axiosInstance from "../../utils/axiosInstance";
import { CheckCircle, FileText, Lock } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { updateUser } from "../../redux/authslice";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const VerifyIdentity = () => {
  const { user, stepMessage } = useSelector((state) => state.auth);

  const [address, setAddress] = useState({
    city: "",
    state: "",
    country: "",
    pinCode: "",
  });

  const [documents, setDocuments] = useState({
    aadhar: null,
    pan: null,
    idProof: null,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const step1Done = user?.isActive === true;
  const step2Enabled = step1Done && user?.kycStatus === "initial_verified";

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axiosInstance.get("/user/me", {
          withCredentials: true,
        });
        if (res.data?.success && res.data.user) {
          dispatch(
            updateUser({
              ...res.data.user,
              stepMessage: res.data.stepMessage,
            })
          );
        }
        if (res.data.user.isActive && res.data.user.kycStatus === "verified") {
          navigate("/");
        }
      } catch (err) {
        console.error("Failed to fetch user data:", err);
      }
    };

    fetchUser();
  }, [dispatch,navigate]);

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setDocuments((prev) => ({
      ...prev,
      [name]: files[0],
    }));
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmitKyc = async () => {
    setError("");
    setSuccess("");

    if (
      !address.city ||
      !address.state ||
      !address.country ||
      !address.pinCode
    ) {
      return setError("Complete address is required.");
    }

    if (!documents.aadhar || !documents.pan || !documents.idProof) {
      return setError("All documents are required.");
    }

    const formData = new FormData();
    formData.append("address", JSON.stringify(address));
    formData.append("aadhar", documents.aadhar);
    formData.append("pan", documents.pan);
    formData.append("idProof", documents.idProof);

    try {
      setLoading(true);
      const res = await axiosInstance.post("/user/submit-docs", formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (res.data?.success) {
        setSuccess(res.data.message);
      }
    } catch (err) {
      setError(err.response?.data?.message || "KYC submission failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 mb-12 mt-32 bg-white rounded-sm shadow-lg">
      {/* Title */}
      <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
        Agent / Sponsorer Verification
      </h2>

      {/* Stepper */}
      <div className="flex items-center justify-between mb-10">
        {/* Step 1 */}
        <div className="flex items-center gap-3">
          <div
            className={`h-12 w-12 rounded-full flex items-center justify-center ${
              step1Done ? "bg-green-600 text-white" : "bg-orange-600 text-white"
            }`}
          >
            {step1Done ? <CheckCircle size={24} /> : "1"}
          </div>
          <div>
            <p className="font-semibold text-gray-900">Admin Approval</p>
            <p className="text-sm text-gray-500">Account activation</p>
          </div>
        </div>

        <div
          className={`flex-1 h-1 mx-4 ${
            step1Done ? "bg-green-400" : "bg-gray-300"
          }`}
        />

        {/* Step 2 */}
        <div className="flex items-center gap-3">
          <div
            className={`h-12 w-12 rounded-full flex items-center justify-center ${
              step2Enabled
                ? "bg-orange-600 text-white"
                : "bg-gray-300 text-gray-600"
            }`}
          >
            {step2Enabled ? <FileText size={22} /> : <Lock size={22} />}
          </div>
          <div>
            <p
              className={`font-semibold ${
                step2Enabled ? "text-gray-900" : "text-gray-400"
              }`}
            >
              KYC Submission
            </p>
            <p
              className={`text-sm ${
                step2Enabled ? "text-gray-500" : "text-gray-400"
              }`}
            >
              Documents & address
            </p>
          </div>
        </div>
      </div>

      {/* Step 1 Message */}
      <div
        className={`rounded-xl p-5 border mb-8 ${
          step1Done
            ? "bg-green-50 border-green-200 text-green-800"
            : "bg-orange-50 border-orange-200 text-orange-800"
        }`}
      >
        <h4 className="font-semibold mb-1">
          {step1Done ? "Step 1 Completed ✅" : "Step 1 In Progress ⏳"}
        </h4>
        <p className="text-sm leading-relaxed">{stepMessage}</p>
      </div>

      {/* Step 2 Form */}
      {step2Enabled && (
        <div className="bg-gray-50 p-6 rounded-2xl shadow-inner">
          <h3 className="text-xl font-semibold mb-4">
            Step 2: Submit KYC Documents
          </h3>

          {error && (
            <div className="mb-4 text-red-700 bg-red-50 border border-red-200 p-3 rounded">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-4 text-green-700 bg-green-50 border border-green-200 p-3 rounded">
              {success}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {["city", "state", "country", "pinCode"].map((field) => (
              <div key={field} className="relative">
                <input
                  type="text"
                  name={field}
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                  value={address[field]}
                  onChange={handleAddressChange}
                  className="peer w-full rounded-xl border border-gray-300 bg-gray-50 px-4 pt-5 pb-2 text-gray-900 placeholder-transparent shadow-sm focus:border-orange-500 focus:ring-2 focus:ring-orange-300 focus:outline-none transition"
                />
                <label className="absolute left-4 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-gray-700 peer-focus:text-sm">
                  {field.charAt(0).toUpperCase() + field.slice(1)}
                </label>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {["aadhar", "pan", "idProof"].map((doc) => (
              <div
                key={doc}
                className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-6 hover:border-orange-400 hover:bg-orange-50 transition cursor-pointer relative"
              >
                <label
                  htmlFor={doc}
                  className="flex flex-col items-center justify-center w-full cursor-pointer"
                >
                  <span className="mb-2 text-gray-700 font-semibold">
                    {doc.toUpperCase()}
                  </span>
                  <span className="text-xs text-gray-500 mb-3 text-center">
                    Upload {doc} document
                  </span>
                  <div className="bg-orange-100 text-orange-700 px-4 py-2 rounded-lg text-sm font-medium shadow-inner">
                    Choose File
                  </div>
                  {documents[doc] && (
                    <span className="mt-2 text-sm text-gray-800 truncate w-full text-center">
                      {documents[doc].name}
                    </span>
                  )}
                </label>

                <input
                  type="file"
                  id={doc}
                  name={doc}
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
            ))}
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmitKyc}
            disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold transition ${
              loading
                ? "bg-orange-400 cursor-not-allowed"
                : "bg-orange-600 hover:bg-orange-700 text-white"
            }`}
          >
            {loading ? "Submitting..." : "Submit KYC"}
          </button>
        </div>
      )}

      {!step2Enabled && (
        <p className="text-center text-gray-500 mt-4">
          Step 2 will unlock once admin approves your account.
        </p>
      )}
    </div>
  );
};

export default VerifyIdentity;
