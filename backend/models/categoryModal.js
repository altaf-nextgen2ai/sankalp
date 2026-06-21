import mongoose from "mongoose";
import slugify from "slugify";

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: { type: String },
    parentCategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      default: null,
    },
    icon: {
      secure_url: { type: String },
      public_id: { type: String },
    },
    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    metaTitle: { type: String },
    metaDescription: { type: String },
    keywords: [{ type: String }],
  },
  { timestamps: true }
);

categorySchema.pre("validate", function (next) {
  if (this.name && !this.slug) {
    let baseSlug = slugify(this.name, { lower: true, strict: true });

    // Hindi (Devanagari) text ko slugify transliterate nahi karta, khali string deta hai
    // is case mein unique fallback slug generate karo
    if (!baseSlug) {
      baseSlug = `category-${Date.now()}`;
    }

    this.slug = baseSlug;
  }
  next();
});

categorySchema.index({
  name: "text",
  slug: 1,
});

const Category = mongoose.model("Category", categorySchema);

export default Category;