import { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import toast from "react-hot-toast";

const Stock = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get("/product/all-public-products");
      setProducts(res.data.data);
    } catch (err) {
      const message =
        err?.response?.data?.message || "Failed to fetch products";
      console.log(message);
    } finally {
      setLoading(false);
    }
  };

  const handleStockUpdate = async (id, stock) => {
    if (stock < 0) return toast.error("Stock cannot be negative");

    try {
      setUpdating(id);
      await axiosInstance.patch(`/product/update-stock/${id}`, {
        stock: Number(stock),
      });

      setProducts((prev) =>
        prev.map((p) => (p._id === id ? { ...p, stock: Number(stock) } : p)),
      );
    } catch (err) {
      toast.error(err?.response?.data?.message || "Update failed");
    } finally {
      setUpdating(null);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">📦 Product Stock Management</h1>

      {loading ? (
        <p className="text-gray-500">Loading products...</p>
      ) : (
        <div className="rounded-xl border overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="p-3 text-left">Image</th>
                <th className="p-3 text-left">Product</th>
                <th className="p-3 text-left">Stock</th>
                <th className="p-3 text-left">Update</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product._id} className="border-t hover:bg-gray-50">
                  <td className="p-3">
                    <img
                      src={product.images?.[0]?.secure_url}
                      alt=""
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                  </td>

                  <td className="p-3 font-medium">{product.name?.english}</td>

                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        product.stock < 5
                          ? "bg-red-100 text-red-600"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      {product.stock}
                    </span>
                  </td>

                  <td className="p-3 flex items-center gap-2">
                    <input
                      type="number"
                      defaultValue={product.stock}
                      className="w-24 px-2 py-1 border rounded-md"
                      onBlur={(e) =>
                        handleStockUpdate(product._id, e.target.value)
                      }
                    />

                    {updating === product._id && (
                      <span className="text-xs text-gray-500">Updating...</span>
                    )}
                  </td>
                </tr>
              ))}

              {products.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-6 text-center text-gray-500">
                    No products found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Stock;
