import { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import toast from "react-hot-toast";

const inputStyle =
  "w-full px-4 py-2 border border-gray-300 rounded-lg bg-white " +
  "focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none";

const ProductCategory = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [filters, setFilters] = useState({
    search: "",
    isActive: "",
    sortBy: "createdAt",
    order: "desc",
  });

  const [form, setForm] = useState({
    name: "",
    description: "",
    parentCategory: "",
    metaTitle: "",
    metaDescription: "",
    keywords: "",
  });

  const [iconFile, setIconFile] = useState(null);
  const [iconPreview, setIconPreview] = useState(null);

  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const params = {
        page,
        limit: 10,
        search: filters.search,
        sortBy: filters.sortBy,
        order: filters.order,
      };

      if (filters.isActive !== "") {
        params.isActive = filters.isActive;
      }

      const res = await axiosInstance.get("/category/all-category", {
        params,
      });

      setCategories(res.data.categories || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [page]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIconFile(file);
    setIconPreview(URL.createObjectURL(file));
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm({
      name: "",
      description: "",
      parentCategory: "",
      metaTitle: "",
      metaDescription: "",
      keywords: "",
    });
    setIconFile(null);
    setIconPreview(null);
    setEditId(null);
  };

  const submitCategory = async () => {
    setLoading(true);
    try {
      const fd = new FormData();

      Object.entries(form).forEach(([k, v]) => {
        if (v !== undefined && v !== null) {
          fd.append(k, v);
        }
      });

      if (iconFile) {
        fd.append("icon", iconFile);
      }

      const config = {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      };

      if (editId) {
        await axiosInstance.put(
          `/category/update-category/${editId}`,
          fd,
          config
        );
      } else {
        await axiosInstance.post("/category/create-category", fd, config);
      }

      setShowModal(false);
      resetForm();
      fetchCategories();
    } catch (error) {
      console.error("Category submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  const openEdit = (cat) => {
    setEditId(cat._id);
    setForm({
      name: cat.name || "",
      description: cat.description || "",
      parentCategory: cat.parentCategory?._id || "",
      metaTitle: cat.metaTitle || "",
      metaDescription: cat.metaDescription || "",
      keywords: cat.keywords || "",
    });
    setIconPreview(cat.icon?.secure_url || null);
    setIconFile(null);
    setShowModal(true);
  };

  const toggleCategory = async (id) => {
    try {
      const { data } = await axiosInstance.patch(`/category/toggle/${id}`);
      if (data.success) {
        toast.success(data.message);
        fetchCategories();
      }
    } catch (err) {
      const message = err?.response?.data?.message;
      toast.error(message);
      console.error(message);
    }
  };

  const deleteCategory = async (id) => {
    try {
      const { data } = await axiosInstance.patch(`/category/soft-delete/${id}`);
      if (data.success) {
        toast.success(data.message);
        fetchCategories();
      }
    } catch (err) {
      const message = err?.response?.data?.message;
      toast.error(message);
      console.error(message);
    }
  };

  return (
    <div className="p-4 sm:p-6 max-w-[1920px] mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <h2 className="text-2xl sm:text-3xl font-bold">Product Categories</h2>
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold"
        >
          + Create Category
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <input
          placeholder="Search category..."
          className={inputStyle}
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />

        <select
          className={inputStyle}
          value={filters.isActive}
          onChange={(e) => setFilters({ ...filters, isActive: e.target.value })}
        >
          <option value="">All Status</option>
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>

        <select
          className={inputStyle}
          value={filters.sortBy}
          onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
        >
          <option value="createdAt">Created Date</option>
          <option value="name">Name</option>
        </select>

        <select
          className={inputStyle}
          value={filters.order}
          onChange={(e) => setFilters({ ...filters, order: e.target.value })}
        >
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>

        <button
          onClick={() => {
            setPage(1);
            fetchCategories();
          }}
          className="bg-gray-900 hover:bg-black text-white rounded-lg font-semibold"
        >
          Apply
        </button>
      </div>

      <div className="space-y-4">
        {loading && (
          <div className="text-center py-16 text-gray-500">Loading...</div>
        )}

        {!loading && categories.length === 0 && (
          <div className="bg-white border rounded-xl py-16 text-center text-gray-500">
            No categories found
          </div>
        )}

        {categories.map((cat) => (
          <div
            key={cat._id}
            className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col lg:flex-row gap-6 items-start lg:items-center"
          >
            <img
              src={cat.icon?.secure_url || "/placeholder.png"}
              alt={cat.name}
              className="w-20 h-20 rounded-lg object-cover border"
            />

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-gray-500">Name</p>
                <p className="font-semibold">{cat.name}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Parent</p>
                <p>{cat.parentCategory?.name || "-"}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Status</p>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    cat.isActive
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {cat.isActive ? "Active" : "Inactive"}
                </span>
              </div>

              <div className="flex flex-wrap gap-3 lg:justify-end">
                <button
                  onClick={() => openEdit(cat)}
                  className="border px-5 py-2 rounded-lg hover:bg-gray-100"
                >
                  Edit
                </button>
                <button
                  onClick={() => toggleCategory(cat._id)}
                  className={`px-5 py-2 rounded-lg text-white ${
                    cat.isActive
                      ? "bg-yellow-500 hover:bg-yellow-600"
                      : "bg-green-600 hover:bg-green-700"
                  }`}
                >
                  {cat.isActive ? "Deactivate" : "Activate"}
                </button>
                <button
                  onClick={() => deleteCategory(cat._id)}
                  className="px-5 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-5 py-2 border rounded-lg disabled:opacity-50"
        >
          Previous
        </button>
        <span>
          Page {page} / {totalPages}
        </span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="px-5 py-2 border rounded-lg disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-2xl rounded-xl p-6 space-y-4">
            <h3 className="text-xl font-bold">
              {editId ? "Update Category" : "Create Category"}
            </h3>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Category Name"
              className={inputStyle}
            />

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Description"
              className={inputStyle}
            />

            <input type="file" accept="image/*" onChange={handleImageChange} />

            {iconPreview && (
              <div className="flex items-center gap-4">
                <img
                  src={iconPreview}
                  alt="Preview"
                  className="w-20 h-20 rounded-lg border object-cover"
                />
                {iconFile && (
                  <p className="text-sm text-gray-600">{iconFile.name}</p>
                )}
              </div>
            )}

            <input
              name="metaTitle"
              value={form.metaTitle}
              onChange={handleChange}
              placeholder="Meta Title"
              className={inputStyle}
            />

            <textarea
              name="metaDescription"
              value={form.metaDescription}
              onChange={handleChange}
              placeholder="Meta Description"
              className={inputStyle}
            />

            <input
              name="keywords"
              value={form.keywords}
              onChange={handleChange}
              placeholder="Keywords (comma separated)"
              className={inputStyle}
            />

            <div className="flex justify-end gap-4 pt-4">
              <button
                onClick={() => setShowModal(false)}
                className="px-5 py-2 border rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={submitCategory}
                disabled={loading}
                className={`px-6 py-2 rounded-lg flex items-center justify-center gap-2
    ${
      loading
        ? "bg-blue-400 cursor-not-allowed"
        : "bg-blue-600 hover:bg-blue-700"
    }
    text-white`}
              >
                {loading && (
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                )}
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductCategory;
