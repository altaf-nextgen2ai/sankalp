import { useEffect, useState } from "react";
import {
  Plus,
  X,
  Loader2,
  Search,
  Edit,
  ChevronLeft,
  ChevronRight,
  Trash2,
} from "lucide-react";
import axiosInstance from "../utils/axiosInstance";
import Select from "react-select";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const Product = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [filters, setFilters] = useState({
    search: "",
    category: "",
    brand: "",
    minPrice: "",
    maxPrice: "",
    sortBy: "createdAt",
    sortOrder: "desc",
  });

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [categories, setCategories] = useState([]);
  const [catLoading, setCatLoading] = useState(false);

  const emptyForm = {
    name: "",
    price: "",
    category: "",
    images: [],
  };

  const [form, setForm] = useState(emptyForm);

  const fetchCategories = async () => {
    try {
      setCatLoading(true);
      const { data } = await axiosInstance.get("/category/all-category");

      if (data.success) {
        setCategories(
          data.categories.map((c) => ({
            value: c._id,
            label: c.name,
          }))
        );
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      setCatLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data } = await axiosInstance.get("/product/all-product", {
        params: { page, limit: 10, ...filters },
      });
      if (data.success) {
        setProducts(data.products);
        setTotalPages(data.totalPages);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [page, filters]);

  const handleEdit = (p) => {
    setEditId(p._id);
    setForm({
      name: p.name?.hindi || "",
      price: p.price,
      category: p.category?._id || "",
      images: p.images?.map((i) => i.secure_url) || [],
    });
    setOpen(true);
  };

  // ✅ DELETE FUNCTION
  const handleDelete = async (productId) => {
    const confirmDelete = window.confirm(
      "क्या आप वाकई इस उत्पाद को delete करना चाहते हैं?"
    );
    
    if (!confirmDelete) return;

    try {
      const { data } = await axiosInstance.delete(
        `/product/soft-delete/${productId}`
      );
      
      if (data.success) {
        toast.success("Product deleted successfully");
        fetchProducts();
      }
    } catch (err) {
      const message = err?.response?.data?.message || "Delete failed";
      console.error(message);
      toast.error(message);
    }
  };

  // ✅ HARD DELETE FUNCTION (Permanent)
  const handleHardDelete = async (productId) => {
    const confirmDelete = window.confirm(
      "⚠️ क्या आप वाकई इस उत्पाद को permanently delete करना चाहते हैं?\nयह action वापस नहीं लिया जा सकता!"
    );
    
    if (!confirmDelete) return;

    try {
      const { data } = await axiosInstance.delete(
        `/product/hard-delete/${productId}`
      );
      
      if (data.success) {
        toast.success("Product permanently deleted");
        fetchProducts();
      }
    } catch (err) {
      const message = err?.response?.data?.message || "Delete failed";
      console.error(message);
      toast.error(message);
    }
  };

  const submitHandler = async () => {
    try {
      const fd = new FormData();
      fd.append("name", JSON.stringify({ english: form.name, hindi: form.name }));
      fd.append("price", form.price);
      fd.append("category", form.category);

      form.images.forEach((img) => {
        if (typeof img !== "string") {
          fd.append("images", img);
        }
      });

      if (editId) {
        const { data } = await axiosInstance.put(
          `/product/update-product/${editId}`,
          fd,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
        if (data.success) {
          toast.success(data.message);
          setOpen(false);
          setEditId(null);
          setForm(emptyForm);
          fetchProducts();
        }
      } else {
        const { data } = await axiosInstance.post(
          "/product/create-product",
          fd,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
        toast.success(data.message);
        setOpen(false);
        setEditId(null);
        setForm(emptyForm);
        fetchProducts();
      }
    } catch (err) {
      const message = err?.response?.data?.message;
      console.error(message);
      toast.error(message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-[1920px] mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold">Products</h1>
          <button
            onClick={() => {
              setEditId(null);
              setForm(emptyForm);
              setOpen(true);
            }}
            className="flex gap-2 bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
          >
            <Plus size={18} /> Add Product
          </button>
        </div>

        <div className="bg-white p-4 rounded shadow flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Search size={16} />
            <input
              placeholder="Search"
              className="border-b outline-none"
              value={filters.search}
              onChange={(e) =>
                setFilters({ ...filters, search: e.target.value })
              }
            />
          </div>

          <input
            type="number"
            placeholder="Min Price"
            className="border p-2 rounded"
            value={filters.minPrice}
            onChange={(e) =>
              setFilters({ ...filters, minPrice: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Max Price"
            className="border p-2 rounded"
            value={filters.maxPrice}
            onChange={(e) =>
              setFilters({ ...filters, maxPrice: e.target.value })
            }
          />

          <select
            className="border p-2 rounded"
            value={filters.sortBy}
            onChange={(e) =>
              setFilters({ ...filters, sortBy: e.target.value })
            }
          >
            <option value="createdAt">Created Date</option>
            <option value="price">Price</option>
            <option value="name">Name</option>
          </select>

          <select
            className="border p-2 rounded"
            value={filters.sortOrder}
            onChange={(e) =>
              setFilters({ ...filters, sortOrder: e.target.value })
            }
          >
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </div>

        {loading ? (
          <div className="p-20 flex justify-center">
            <Loader2 className="animate-spin" size={40} />
          </div>
        ) : (
          <div className="w-full flex flex-col gap-6">
            {products.length === 0 ? (
              <div className="bg-white rounded shadow-lg p-20 text-center text-gray-500">
                No products found
              </div>
            ) : (
              products.map((p) => (
                <div
                  key={p._id}
                  className="bg-white rounded shadow-lg w-full flex flex-col md:flex-row gap-4 p-6"
                >
                  <div className="flex-shrink-0 w-full md:w-64">
                    <img
                      src={p.images?.[0]?.secure_url || "/placeholder-image.jpg"}
                      alt={p.name?.hindi}
                      className="w-full h-48 object-cover rounded"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between gap-2">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-semibold">{p.name?.hindi}</h3>
                      <div className="flex items-center gap-3 flex-wrap">
                        <Link
                          to={`/admin-dashboard/product-description/${p._id}`}
                          className="text-green-600 text-sm font-medium hover:underline"
                        >
                          Product Description
                        </Link>
                        <button
                          onClick={() => handleEdit(p)}
                          className="flex items-center gap-1 text-blue-600 hover:text-blue-800"
                        >
                          <Edit size={16} /> Edit
                        </button>
                        <button
                          onClick={() => handleDelete(p._id)}
                          className="flex items-center gap-1 text-red-600 hover:text-red-800"
                          title="Soft Delete"
                        >
                          <Trash2 size={16} /> Delete
                        </button>
                        {p.isDeleted && (
                          <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">
                            Deleted
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm">
                      <p className="w-full md:w-auto">
                        <span className="font-semibold">Price:</span> ₹{p.price}
                      </p>
                      {p.discountPrice && (
                        <p className="w-full md:w-auto">
                          <span className="font-semibold">Discount:</span> ₹{p.discountPrice}
                        </p>
                      )}
                      <p className="w-full md:w-auto">
                        <span className="font-semibold">Stock:</span> {p.stock}
                      </p>
                      <p className="w-full md:w-auto">
                        <span className="font-semibold">Category:</span>{" "}
                        {p.category?.name || "N/A"}
                      </p>
                      {p.brand && (
                        <p className="w-full md:w-auto">
                          <span className="font-semibold">Brand:</span>{" "}
                          {p.brand?.name || "N/A"}
                        </p>
                      )}
                      <p className="w-full md:w-auto">
                        <span className="font-semibold">Status:</span>{" "}
                        <span className={p.isActive ? "text-green-600" : "text-red-600"}>
                          {p.isActive ? "Active" : "Inactive"}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        <div className="flex justify-end items-center gap-4 mt-4">
          <button
            className={`flex items-center gap-1 px-3 py-1 rounded border ${
              page === 1 ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100"
            }`}
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            <ChevronLeft size={18} /> Prev
          </button>

          <span className="text-sm font-medium">
            Page {page} of {totalPages}
          </span>

          <button
            className={`flex items-center gap-1 px-3 py-1 rounded border ${
              page === totalPages
                ? "opacity-50 cursor-not-allowed"
                : "hover:bg-gray-100"
            }`}
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/40 flex justify-center items-start overflow-y-auto pt-10">
          <div className="bg-white w-full max-w-md p-6 rounded space-y-4 shadow-lg">
            <div className="flex justify-between items-center sticky top-0 bg-white z-10 py-2">
              <h2 className="font-semibold text-lg">
                {editId ? "उत्पाद अपडेट करें" : "नया उत्पाद जोड़ें"}
              </h2>
              <X className="cursor-pointer hover:text-red-500" onClick={() => setOpen(false)} />
            </div>

            <div>
              <label className="text-sm font-medium block mb-1">नाम *</label>
              <input
                placeholder="उत्पाद का नाम"
                className="border p-2 w-full outline-none rounded focus:border-black"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div>
              <label className="text-sm font-medium block mb-1">कीमत *</label>
              <input
                type="number"
                placeholder="कीमत"
                className="border p-2 w-full outline-none rounded focus:border-black"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </div>

            <div>
              <label className="text-sm font-medium block mb-1">श्रेणी *</label>
              <Select
                isLoading={catLoading}
                options={categories}
                placeholder="श्रेणी चुनें"
                value={categories.find((c) => c.value === form.category) || null}
                onChange={(option) =>
                  setForm({ ...form, category: option?.value || "" })
                }
                className="text-sm"
              />
            </div>

            <div>
              <label className="text-sm font-medium block mb-1">तस्वीर</label>
              <input
                type="file"
                multiple
                accept="image/*"
                className="w-full"
                onChange={(e) => {
                  const files = Array.from(e.target.files);
                  setForm({ ...form, images: files });
                }}
              />

              {form.images && form.images.length > 0 && (
                <div className="flex gap-2 flex-wrap mt-2">
                  {form.images.map((img, idx) => (
                    <div
                      key={idx}
                      className="w-24 h-24 border rounded overflow-hidden relative"
                    >
                      <img
                        src={
                          typeof img === "string"
                            ? img
                            : URL.createObjectURL(img)
                        }
                        alt={`Preview ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const newImages = [...form.images];
                          newImages.splice(idx, 1);
                          setForm({ ...form, images: newImages });
                        }}
                        className="absolute top-1 right-1 bg-black/50 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-black/70"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={submitHandler}
              className="bg-black text-white w-full py-2 rounded hover:bg-gray-800 transition"
            >
              {editId ? "अपडेट करें" : "सहेजें"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Product;