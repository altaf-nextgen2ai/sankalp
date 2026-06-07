import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "../utils/axiosInstance";
import toast from "react-hot-toast";

const Spec = ({ label, value }) => {
  return (
    <div className="bg-gray-50 border rounded-lg p-4">
      <p className="text-xs uppercase text-gray-500 tracking-wide">{label}</p>
      <p className="text-sm font-semibold text-gray-800 mt-1">{value}</p>
    </div>
  );
};

const ProductDescription = () => {
  const { productId } = useParams();

  const [editData, setEditData] = useState(null);
  const [productDesc, setProductDesc] = useState(null);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    highlights: "",
    productDescription: "",
    weight: "",
    volume: "",
    dimensions: "",
    material: "",
    color: "",
    flavour: "",
    scent: "",
    additionalInfo: "",
  });

  const [media, setMedia] = useState([]);

  const fetchSingle = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(
        `/productDescription/single-description/${productId}`
      );
      setProductDesc(res.data.productDescription);
    } catch (err) {
      const message = err?.response?.data?.message;
      console.log(message);
      setProductDesc(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (productId) fetchSingle();
  }, [productId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setEditData(null);
    setForm({
      highlights: "",
      productDescription: "",
      weight: "",
      volume: "",
      dimensions: "",
      material: "",
      color: "",
      flavour: "",
      scent: "",
      additionalInfo: "",
    });
    setMedia([]);
  };

  const handleSubmit = async () => {
    const fd = new FormData();

    fd.append("productId", productId);
    fd.append("highlights", JSON.stringify(form.highlights.split(",")));

    Object.keys(form).forEach((k) => {
      if (k !== "highlights") {
        fd.append(k, form[k]);
      }
    });

    media.forEach((m) => fd.append("media", m));

    const config = {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    };

    if (editData) {
      const { data } = await axiosInstance.put(
        `/productDescription/update-description/${editData._id}`,
        fd,
        config
      );

      if (data?.success) {
        toast.success(data.message);
        resetForm();
      }
    } else {
      const { data } = await axiosInstance.post(
        "/productDescription/create-description",
        fd,
        config
      );

      if (data?.success) {
        toast.success(data.message);
        resetForm();
      }
    }
  };

  const handleEdit = (d) => {
    setEditData(d);
    setForm({
      highlights: d.highlights?.join(",") || "",
      productDescription: d.productDescription || "",
      weight: d.weight || "",
      volume: d.volume || "",
      dimensions: d.dimensions || "",
      material: d.material || "",
      color: d.color || "",
      flavour: d.flavour || "",
      scent: d.scent || "",
      additionalInfo: d.additionalInfo || "",
    });
  };

  return (
    <div className="bg-gray-100 min-h-screen p-6 space-y-10">
      <div className="max-w-7xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-semibold mb-6 border-b pb-3">
          {editData ? "Update" : "Create"} Product Description
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            { name: "highlights", label: "Highlights (comma separated)" },
            { name: "material", label: "Material" },
            { name: "color", label: "Color" },
            { name: "weight", label: "Weight" },
            { name: "volume", label: "Volume" },
            { name: "dimensions", label: "Dimensions" },
            { name: "flavour", label: "Flavour" },
            { name: "scent", label: "Scent" },
          ].map((field) => (
            <div key={field.name} className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                {field.label}
              </label>
              <input
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={field.label}
              />
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">
            Product Description
          </label>
          <textarea
            rows={4}
            name="productDescription"
            value={form.productDescription}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Write detailed product description here..."
          />
        </div>

        <div className="mt-4 flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">
            Additional Information
          </label>
          <textarea
            rows={3}
            name="additionalInfo"
            value={form.additionalInfo}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Any extra details..."
          />
        </div>

        <div className="mt-6">
          <label className="text-sm font-medium text-gray-700 block mb-2">
            Upload Media
          </label>
          <input
            type="file"
            multiple
            onChange={(e) => setMedia([...e.target.files])}
            className="block w-full text-sm text-gray-600
        file:mr-4 file:py-2 file:px-4
        file:rounded-lg file:border-0
        file:bg-blue-50 file:text-blue-700
        hover:file:bg-blue-100"
          />
        </div>

        {/* ACTION */}
        <div className="mt-8 flex justify-end">
          <button
            onClick={handleSubmit}
            className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-2 rounded-lg font-medium"
          >
            {editData ? "Update Description" : "Create Description"}
          </button>
        </div>
      </div>

      <div className="max-w-[1920px] mx-auto space-y-6">
        {loading && <p className="text-gray-500">Loading...</p>}

        {!loading && !productDesc && (
          <p className="text-gray-500">No product description created yet.</p>
        )}

        {productDesc && (
          <div className="bg-white p-8 shadow rounded-2xl space-y-6">
            {/* HEADER */}
            <div className="flex justify-between items-center border-b pb-4">
              <h3 className="text-xl font-semibold">
                Product Description Details
              </h3>
              <button
                onClick={() => handleEdit(productDesc)}
                className="text-blue-600 font-medium"
              >
                Edit
              </button>
            </div>

            {/* MAIN DESCRIPTION */}
            {productDesc.productDescription && (
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">
                  Description
                </h4>
                <p className="text-gray-700">
                  {productDesc.productDescription}
                </p>
              </div>
            )}

            {/* HIGHLIGHTS */}
            {productDesc.highlights?.length > 0 && (
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">Highlights</h4>
                <ul className="list-disc ml-6 text-gray-700 text-sm">
                  {productDesc.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* SPEC GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {productDesc.weight && (
                <Spec label="Weight" value={productDesc.weight} />
              )}
              {productDesc.volume && (
                <Spec label="Volume" value={productDesc.volume} />
              )}
              {productDesc.dimensions && (
                <Spec label="Dimensions" value={productDesc.dimensions} />
              )}
              {productDesc.material && (
                <Spec label="Material" value={productDesc.material} />
              )}
              {productDesc.color && (
                <Spec label="Color" value={productDesc.color} />
              )}
              {productDesc.flavour && (
                <Spec label="Flavour" value={productDesc.flavour} />
              )}
              {productDesc.scent && (
                <Spec label="Scent" value={productDesc.scent} />
              )}
            </div>

            {/* ADDITIONAL INFO */}
            {productDesc.additionalInfo && (
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">
                  Additional Information
                </h4>
                <p className="text-gray-700 text-sm">
                  {productDesc.additionalInfo}
                </p>
              </div>
            )}

            {/* MEDIA */}
            {productDesc.media?.length > 0 && (
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Media</h4>
                <div className="flex flex-wrap gap-4">
                  {productDesc.media.map((m) => (
                    <img
                      key={m.public_id}
                      src={m.secure_url}
                      className="w-32 h-32 object-cover rounded-lg border"
                    />
                  ))}
                </div>
              </div>
            )}

            {/* STATUS */}
            <div className="flex gap-6 text-sm text-gray-600 border-t pt-4">
              <span>
                <strong>Status:</strong>{" "}
                {productDesc.isActive ? "Active" : "Inactive"}
              </span>
              <span>
                <strong>Deleted:</strong> {productDesc.isDeleted ? "Yes" : "No"}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDescription;
