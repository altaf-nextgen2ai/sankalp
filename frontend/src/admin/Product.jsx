import { useEffect, useState } from "react";
import {
  Plus,
  X,
  Loader2,
  Search,
  Edit,
  ChevronLeft,
  ChevronRight,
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
  const [brands, setBrands] = useState([]);
  const [brandLoading, setBrandLoading] = useState(false);

  const emptyForm = {
    name: { english: "", hindi: "" },
    description: { english: "", hindi: "" },
    price: "",
    discountPrice: "",
    stock: "",
    lowStockAlert: "",
    category: "",
    brand: "",
    tags: "",
    variants: [{ name: "", options: "", priceModifier: 0, stock: 0 }],
    specifications: [{ key: "", value: "" }],
    metaTitle: "",
    metaDescription: "",
    images: [],
  };

  const [form, setForm] = useState(emptyForm);

  const fetchBrands = async () => {
    try {
      setBrandLoading(true);
      const { data } = await axiosInstance.get("/brand/all-brand");

      setBrands(
        data.brands.map((b) => ({
          value: b._id,
          label: b.name,
        }))
      );
    } finally {
      setBrandLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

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
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [page, filters]);

  const addVariant = () => {
    setForm({
      ...form,
      variants: [
        ...form.variants,
        { name: "", options: "", priceModifier: 0, stock: 0 },
      ],
    });
  };

  const removeVariant = (index) => {
    const vs = form.variants.filter((_, i) => i !== index);
    setForm({ ...form, variants: vs });
  };

  const addSpec = () => {
    setForm({
      ...form,
      specifications: [...form.specifications, { key: "", value: "" }],
    });
  };

  const removeSpec = (index) => {
    const specs = form.specifications.filter((_, i) => i !== index);
    setForm({ ...form, specifications: specs });
  };

  const handleEdit = (p) => {
    setEditId(p._id);
    setForm({
      ...emptyForm,
      ...p,
      category: p.category?._id || "",
      brand: p.brand?._id || "",
      tags: p.tags?.join(","),
      variants: p.variants?.map((v) => ({
        name: v.name,
        options: v.options?.join(","),
        priceModifier: v.priceModifier,
        stock: v.stock,
      })),
      specifications: p.specifications || [{ key: "", value: "" }],
      images: p.images?.map((i) => i.secure_url) || [],
    });
    setOpen(true);
  };

  const submitHandler = async () => {
    try {
      const fd = new FormData();
      fd.append("name", JSON.stringify(form.name));
      fd.append("description", JSON.stringify(form.description));
      fd.append("price", form.price);
      fd.append("discountPrice", form.discountPrice);
      fd.append("stock", form.stock);
      fd.append("lowStockAlert", form.lowStockAlert);
      fd.append("category", form.category);
      fd.append("brand", form.brand);
      fd.append("tags", JSON.stringify(form.tags ? form.tags.split(",") : []));
      fd.append(
        "variants",
        JSON.stringify(
          form.variants.map((v) => ({
            name: v.name,
            options: v.options.split(","),
            priceModifier: Number(v.priceModifier),
            stock: Number(v.stock),
          }))
        )
      );
      fd.append("specifications", JSON.stringify(form.specifications));
      fd.append("metaTitle", form.metaTitle);
      fd.append("metaDescription", form.metaDescription);

      form.images.forEach((img) => {
        if (typeof img !== "string") {
          fd.append("images", img);
        }
      });

      if (editId) {
        const { data } = await axiosInstance.put(
          `/create/update-product/${editId}`,
          fd,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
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
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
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
      toast.error(message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-[1920px] mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold">Products</h1>
          <button
            onClick={() => setOpen(true)}
            className="flex gap-2 bg-black text-white px-4 py-2 rounded"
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

          <label className="text-sm font-medium">Category *</label>

          <Select
            isLoading={catLoading}
            options={categories}
            placeholder="Select Category"
            value={categories.find((c) => c.value === form.category) || null}
            onChange={(option) =>
              setForm({ ...form, category: option?.value || "" })
            }
            className="text-sm"
          />

          <input
            placeholder="Brand ID"
            className="border p-2 rounded"
            value={filters.brand}
            onChange={(e) => setFilters({ ...filters, brand: e.target.value })}
          />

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
        </div>

        {loading ? (
          <div className="p-20 flex justify-center">
            <Loader2 className="animate-spin" />
          </div>
        ) : (
          <div className="w-full flex flex-col gap-6">
            {products.map((p) => (
              <div
                key={p._id}
                className="bg-white rounded shadow-lg w-full flex flex-col md:flex-row gap-4 p-6"
              >
                {/* IMAGE */}
                <div className="flex-shrink-0 w-full md:w-64">
                  <img
                    src={p.images?.[0]?.secure_url}
                    alt={p.name?.english}
                    className="w-full h-48 object-cover rounded"
                  />
                </div>

                {/* DETAILS */}
                <div className="flex-1 flex flex-col justify-between gap-2">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold">{p.name?.english}</h3>
                    <div className="flex items-center gap-3">
                      {/* Product Description Link */}
                      <Link
                        to={`/admin-dashboard/product-description/${p._id}`}
                        className="text-green-600 text-sm font-medium hover:underline"
                      >
                        Product Description
                      </Link>

                      {/* Edit Button */}
                      <button
                        onClick={() => handleEdit(p)}
                        className="flex items-center gap-1 text-blue-600"
                      >
                        <Edit size={16} /> Edit
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm">
                    <p className="w-full md:w-auto text-gray-700">
                      <span className="font-semibold">English:</span>{" "}
                      {p.description?.english}
                    </p>
                    <p className="w-full md:w-auto">
                      <span className="font-semibold">Hindi:</span>{" "}
                      {p.description?.hindi}
                    </p>
                    <p className="w-full md:w-auto">
                      <span className="font-semibold">Price:</span> ₹{p.price}{" "}
                      {p.discountPrice && (
                        <span className="line-through text-gray-400 ml-2">
                          ₹{p.discountPrice}
                        </span>
                      )}
                    </p>
                    <p className="w-full md:w-auto">
                      <span className="font-semibold">Stock:</span> {p.stock} (
                      <span className="text-red-500">
                        Low Alert: {p.lowStockAlert}
                      </span>
                      )
                    </p>
                    <p className="w-full md:w-auto">
                      <span className="font-semibold">Category:</span>{" "}
                      {p.category?.name}
                    </p>
                    <p className="w-full md:w-auto">
                      <span className="font-semibold">Brand:</span>{" "}
                      {p.brand?.name}
                    </p>
                    <p className="w-full md:w-auto">
                      <span className="font-semibold">Tags:</span>{" "}
                      {p.tags?.join(", ")}
                    </p>
                    <p className="w-full md:w-auto">
                      <span className="font-semibold">Variants:</span>{" "}
                      {p.variants
                        ?.map(
                          (v) =>
                            `${v.name}: ${v.options?.join(", ")} | Stock: ${
                              v.stock
                            } | +₹${v.priceModifier}`
                        )
                        .join(" ; ")}
                    </p>
                    <p className="w-full md:w-auto">
                      <span className="font-semibold">Specifications:</span>{" "}
                      {p.specifications
                        ?.map((s) => `${s.key}: ${s.value}`)
                        .join(" ; ")}
                    </p>
                    <p className="w-full md:w-auto">
                      <span className="font-semibold">Meta Title:</span>{" "}
                      {p.metaTitle}
                    </p>
                    <p className="w-full md:w-auto">
                      <span className="font-semibold">Meta Desc:</span>{" "}
                      {p.metaDescription}
                    </p>
                    <p className="w-full md:w-auto">
                      <span className="font-semibold">Rating:</span>{" "}
                      {p.averageRating} / 5 ({p.totalReviews} reviews)
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PAGINATION */}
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

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/40 flex justify-center items-start overflow-y-auto pt-10">
          <div className="bg-white w-full max-w-4xl p-6 rounded space-y-4 shadow-lg">
            <div className="flex justify-between items-center sticky top-0 bg-white z-10 py-2">
              <h2 className="font-semibold text-lg">
                {editId ? "Update" : "Create"} Product
              </h2>
              <X className="cursor-pointer" onClick={() => setOpen(false)} />
            </div>

            {/* NAME */}
            <input
              placeholder="Name (English)"
              className="border p-2 w-full outline-none"
              value={form.name.english}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: { ...form.name, english: e.target.value },
                })
              }
            />
            <input
              placeholder="Name (Hindi)"
              className="border p-2 w-full outline-none"
              value={form.name.hindi}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: { ...form.name, hindi: e.target.value },
                })
              }
            />

            {/* DESCRIPTION */}
            <textarea
              placeholder="Description (English)"
              className="border p-2 w-full outline-none"
              value={form.description.english}
              onChange={(e) =>
                setForm({
                  ...form,
                  description: { ...form.description, english: e.target.value },
                })
              }
            />
            <textarea
              placeholder="Description (Hindi)"
              className="border p-2 w-full outline-none"
              value={form.description.hindi}
              onChange={(e) =>
                setForm({
                  ...form,
                  description: { ...form.description, hindi: e.target.value },
                })
              }
            />

            {/* PRICING */}
            <div className="grid grid-cols-2 gap-4">
              <input
                type="number"
                placeholder="Price *"
                className="border p-2 outline-none"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
              <input
                type="number"
                placeholder="Discount Price"
                className="border p-2 outline-none"
                value={form.discountPrice}
                onChange={(e) =>
                  setForm({ ...form, discountPrice: e.target.value })
                }
              />
            </div>

            {/* STOCK */}
            <div className="grid grid-cols-2 gap-4">
              <input
                type="number"
                placeholder="Stock"
                className="border p-2 outline-none"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
              />

              <input
                type="number"
                placeholder="Low Stock Alert"
                className="border p-2 outline-none"
                value={form.lowStockAlert}
                onChange={(e) =>
                  setForm({ ...form, lowStockAlert: e.target.value })
                }
              />
            </div>

            <label className="text-sm font-medium">Category *</label>
            <Select
              isLoading={catLoading}
              options={categories}
              placeholder="Select Category"
              value={categories.find((c) => c.value === form.category) || null}
              onChange={(option) =>
                setForm({ ...form, category: option?.value || "" })
              }
              className="text-sm"
            />

            <label className="text-sm font-medium">Brand</label>
            <Select
              isLoading={brandLoading}
              options={brands}
              placeholder="Select Brand"
              value={brands.find((b) => b.value === form.brand) || null}
              onChange={(option) =>
                setForm({ ...form, brand: option?.value || "" })
              }
              className="text-sm"
            />
            <input
              placeholder="Tags (comma separated)"
              className="border p-2 w-full outline-none"
              value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
            />

            {form.variants.map((v, i) => (
              <div key={i} className="border p-3 rounded space-y-2">
                <input
                  placeholder="Variant Name (e.g. Size, Color)"
                  value={v.name}
                  onChange={(e) => {
                    const vs = [...form.variants];
                    vs[i].name = e.target.value;
                    setForm({ ...form, variants: vs });
                  }}
                  className="border p-2 w-full"
                />

                <input
                  placeholder="Options (comma separated)"
                  value={v.options}
                  onChange={(e) => {
                    const vs = [...form.variants];
                    vs[i].options = e.target.value;
                    setForm({ ...form, variants: vs });
                  }}
                  className="border p-2 w-full"
                />

                <input
                  type="number"
                  placeholder="Price Modifier"
                  value={v.priceModifier}
                  onChange={(e) => {
                    const vs = [...form.variants];
                    vs[i].priceModifier = e.target.value;
                    setForm({ ...form, variants: vs });
                  }}
                  className="border p-2 w-full"
                />

                <input
                  type="number"
                  placeholder="Variant Stock"
                  value={v.stock}
                  onChange={(e) => {
                    const vs = [...form.variants];
                    vs[i].stock = e.target.value;
                    setForm({ ...form, variants: vs });
                  }}
                  className="border p-2 w-full"
                />

                {form.variants.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeVariant(i)}
                    className="text-red-500 text-sm"
                  >
                    Remove Variant
                  </button>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={addVariant}
              className="text-blue-500 mt-2"
            >
              + Add Variant
            </button>

            {form.specifications.map((s, i) => (
              <div key={i} className="flex gap-2">
                <input
                  placeholder="Spec Key"
                  value={s.key}
                  onChange={(e) => {
                    const specs = [...form.specifications];
                    specs[i].key = e.target.value;
                    setForm({ ...form, specifications: specs });
                  }}
                  className="border p-2 flex-1"
                />

                <input
                  placeholder="Spec Value"
                  value={s.value}
                  onChange={(e) => {
                    const specs = [...form.specifications];
                    specs[i].value = e.target.value;
                    setForm({ ...form, specifications: specs });
                  }}
                  className="border p-2 flex-1"
                />

                {form.specifications.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSpec(i)}
                    className="text-red-500"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={addSpec}
              className="text-blue-500 mt-2"
            >
              + Add Specification
            </button>

            <input
              placeholder="Meta Title"
              className="border p-2 w-full outline-none"
              value={form.metaTitle}
              onChange={(e) => setForm({ ...form, metaTitle: e.target.value })}
            />
            <textarea
              placeholder="Meta Description"
              className="border p-2 w-full outline-none"
              value={form.metaDescription}
              onChange={(e) =>
                setForm({ ...form, metaDescription: e.target.value })
              }
            />

            {/* IMAGES */}
            <div>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => {
                  const files = Array.from(e.target.files);
                  setForm({ ...form, images: files });
                }}
              />

              {/* IMAGE PREVIEW */}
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
                        className="absolute top-1 right-1 bg-black/50 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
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
              className="bg-black text-white w-full py-2 rounded"
            >
              SAVE PRODUCT
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Product;
