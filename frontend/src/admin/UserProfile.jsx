import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import axiosInstance from "../utils/axiosInstance";
import AdminCreateUserProfile from "./AdminCreateUserProfile";

const roles = ["all", "user", "agent", "sponsorer", "admin"];

const UserProfile = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [totalPages, setTotalPages] = useState(1);

  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const { data } = await axiosInstance.get("/user/all-users", {
        params: {
          page,
          limit,
          search: search || undefined,
          role: role !== "all" ? role : undefined,
        },
      });

      if (data.success) {
        setUsers(data.users);
        setTotalPages(data.totalPages);
      }
    } catch (err) {
      const message = err?.response?.data?.message;
      console.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page, role]);

  const approveUser = async (id) => {
    try {
      const { data } = await axiosInstance.patch(`/user/approve-user/${id}`);
      if (data.success) {
        toast.success(data.message);
        fetchUsers();
      }
    } catch (err) {
      const message = err?.response?.data?.message;
      toast.error(message);
      console.log(message);
    }
  };

  const approveKyc = async (id) => {
    try {
      const { data } = await axiosInstance.patch(`/user/approve-kyc/${id}`);
      if (data.success) {
        toast.success(data.message);
        fetchUsers();
      }
    } catch (err) {
      const message = err?.response?.data?.message;
      toast.error(message);
      console.log(message);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-100 px-8 py-6">
      <AdminCreateUserProfile/>
      <div className="bg-white p-4 rounded-lg shadow flex flex-wrap gap-4 items-center mb-6">
        <input
          type="text"
          placeholder="Search by name, email, phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-4 py-2 rounded w-[350px]"
        />

        <button
          onClick={() => {
            setPage(1);
            fetchUsers();
          }}
          className="bg-black text-white px-5 py-2 rounded"
        >
          Search
        </button>

        <select
          value={role}
          onChange={(e) => {
            setRole(e.target.value);
            setPage(1);
          }}
          className="border px-4 py-2 rounded"
        >
          {roles.map((r) => (
            <option key={r} value={r}>
              {r.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="text-center mt-10">Loading users...</p>
      ) : users.length === 0 ? (
        <p className="text-center mt-10">No users found</p>
      ) : (
        <div className="space-y-4">
          {users.map((u) => (
            <div
              key={u._id}
              className="
          bg-white rounded-lg shadow p-4
          flex flex-col gap-4
          lg:flex-row lg:justify-between lg:items-center
          w-full
        "
            >
              {/* LEFT INFO */}
              <div className="flex flex-col gap-1 w-full lg:w-[65%]">
                <h3 className="text-base lg:text-lg font-semibold break-words">
                  {u.name}{" "}
                  <span className="text-sm text-gray-500">({u.role})</span>
                </h3>

                <p className="text-sm text-gray-600 break-all">📧 {u.email}</p>

                <p className="text-sm text-gray-600">📱 {u.phone || "N/A"}</p>

                <div className="flex flex-wrap gap-2 mt-2 text-xs lg:text-sm">
                  <span
                    className={`px-3 py-1 rounded-full ${
                      u.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {u.isActive ? "ACTIVE" : "INACTIVE"}
                  </span>

                  <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700">
                    KYC: {u.kycStatus}
                  </span>
                </div>
              </div>

              {/* RIGHT ACTIONS */}
              <div
                className="
            flex flex-col gap-2
            w-full
            sm:flex-row sm:flex-wrap
            lg:w-auto lg:justify-end
          "
              >
                {!u.isActive && ["agent", "sponsorer"].includes(u.role) && (
                  <button
                    onClick={() => approveUser(u._id)}
                    className="
                  bg-green-600 text-white px-4 py-2 rounded
                  w-full sm:w-auto
                "
                  >
                    Approve User
                  </button>
                )}

                {u.kycStatus === "submitted" && (
                  <button
                    onClick={() => approveKyc(u._id)}
                    className="
                bg-blue-600 text-white px-4 py-2 rounded
                w-full sm:w-auto
              "
                  >
                    Approve KYC
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-center gap-4 mt-8">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span className="px-4 py-2">
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default UserProfile;
