import { useState, useEffect } from "react";
import { Loader } from "lucide-react";
import axiosInstance from "../utils/axiosInstance";
import { Link } from "react-router-dom";

const Referrals = () => {
  const [referrals, setReferrals] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const limit = 6;
  const fetchReferrals = async (p = 1) => {
    setLoading(true);
    try {
      const res = await axiosInstance.get(
        `/referral/my-referrals?page=${p}&limit=${limit}`,
        {
          withCredentials: true,
        }
      );

      if (res.data.success) {
        setReferrals(res.data.data.referrals);
        setTotal(res.data.data.totalReferred);
        setPage(p);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReferrals();
  }, []);

  const totalPages = Math.ceil(total / limit) || 1; 


  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center md:text-left">
        Your Referral Network
      </h2>
      <p className="text-gray-500 mb-6 text-center md:text-left">
        Here’s a quick overview of users you have referred. Share more and
        expand your network to earn rewards!
      </p>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader className="animate-spin text-orange-500" size={40} />
        </div>
      ) : referrals.length === 0 ? (
        <p className="text-center text-gray-400 py-10">
          You haven’t referred anyone yet. Start sharing your referral link!
        </p>
      ) : (
        <>
          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-2xl shadow-lg">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="py-3 px-4 text-sm font-semibold text-gray-700">
                    Name
                  </th>
                  <th className="py-3 px-4 text-sm font-semibold text-gray-700">
                    Email
                  </th>
                  <th className="py-3 px-4 text-sm font-semibold text-gray-700">
                    Phone
                  </th>
                  {referrals[0].sponsorer && (
                    <th className="py-3 px-4 text-sm font-semibold text-gray-700">
                      Sponsorer
                    </th>
                  )}
                  <th className="py-3 px-4 text-sm font-semibold text-gray-700">
                    Referral Code
                  </th>{" "}
                  {/* NEW */}
                  <th className="py-3 px-4 text-sm font-semibold text-gray-700">
                    Referred On
                  </th>
                  <th className="py-3 px-4 text-sm font-semibold text-gray-700">
                    Status
                  </th>
                  <th className="py-3 px-4 text-sm font-semibold text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {referrals.map((ref, idx) => (
                  <tr
                    key={idx}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="py-3 px-4 text-sm text-gray-800">
                      {ref.name}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-500">
                      {ref.email}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-500">
                      {ref.phone}
                    </td>
                    {ref.sponsorer && (
                      <td className="py-3 px-4 text-sm text-gray-500">
                        {ref.sponsorer.name}
                      </td>
                    )}
                    <td className="py-3 px-4 text-sm text-gray-500">
                      {ref.referralCode}
                    </td>{" "}
                    {/* NEW */}
                    <td className="py-3 px-4 text-sm text-gray-400">
                      {new Date(ref.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4 text-sm">
                      <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                        Active
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm">
                      <Link
                        to={{
                          pathname: "/agent-dashboard/user-details",
                          search: `?name=${encodeURIComponent(
                            ref.name
                          )}&email=${encodeURIComponent(
                            ref.email
                          )}&referralCode=${encodeURIComponent(
                            ref.referralCode
                          )}`,
                        }}
                        state={{ userId: ref.id }} 
                        className="px-3 py-1 rounded-lg bg-blue-500 text-white hover:bg-blue-600 inline-block text-center"
                      >
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-center items-center gap-2 mt-6 flex-wrap">
            <button
              onClick={() => fetchReferrals(page - 1)}
              disabled={page === 1 || loading}
              className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
            >
              Previous
            </button>

            {[...Array(totalPages || 1)].map((_, i) => (
              <button
                key={i}
                onClick={() => fetchReferrals(i + 1)}
                className={`px-3 py-1 rounded-lg ${
                  page === i + 1
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => fetchReferrals(page + 1)}
              disabled={page === totalPages || loading}
              className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Referrals;
