
"use client";

import { useEffect, useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

type Category = {
  _id: string;
  name: string;
};

export default function CreateListingPage() {
  const router = useRouter();

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    condition: "Used",
    price: "",
    location: "",
    images: "",
  });

  
useEffect(() => {
  const fetchCategories = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/categories`
      );

      const data = await response.json();

      if (response.ok) {
        const categoryList = Array.isArray(data)
          ? data
          : Array.isArray(data.categories)
            ? data.categories
            : Array.isArray(data.data)
              ? data.data
              : [];

        setCategories(categoryList);
      }
    } catch (error) {
      console.error("Failed to load categories:", error);
    }
  };

  fetchCategories();
}, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const imageUrls = formData.images
        .split("\n")
        .map((url) => url.trim())
        .filter(Boolean);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/seller/listings`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            title: formData.title,
            description: formData.description,
            category: formData.category,
            condition: formData.condition,
            price: Number(formData.price),
            location: formData.location,
            images: imageUrls,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create listing.");
      }

      alert("Listing submitted successfully! It is waiting for admin approval.");
      router.push("/dashboard/seller/listings");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-[#D5CDBD] bg-[#FFFDF8] px-4 py-3 text-[#393B32] outline-none focus:border-[#87947A]";

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#393B32]">
          Add a New Listing
        </h1>
        <p className="mt-2 text-sm text-[#77766D]">
          Provide details about the item you want to sell.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-[#E9DDCC] bg-[#FFFDF8] p-6 shadow-sm"
      >
        <div>
          <label className="mb-2 block text-sm font-semibold text-[#393B32]">
            Product Title *
          </label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Samsung Galaxy S22"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-[#393B32]">
            Description *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your product..."
            rows={5}
            className={inputClass}
            required
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#393B32]">
              Category *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={inputClass}
              required
            >
              <option value="">Select category</option>
              {categories.map((category) => (
                <option key={category._id} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#393B32]">
              Condition *
            </label>
            <select
              name="condition"
              value={formData.condition}
              onChange={handleChange}
              className={inputClass}
              required
            >
              <option value="New">New</option>
              <option value="Like New">Like New</option>
              <option value="Used">Used</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
            </select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#393B32]">
              Price (BDT) *
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Enter price"
              min="1"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#393B32]">
              Location *
            </label>
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. Dhanmondi, Dhaka"
              className={inputClass}
              required
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-[#393B32]">
            Product Image URLs *
          </label>
          <textarea
            name="images"
            value={formData.images}
            onChange={handleChange}
            placeholder={"Paste image URLs, one per line"}
            rows={4}
            className={inputClass}
            required
          />
          <p className="mt-2 text-xs text-[#77766D]">
            Add at least one image URL. You can use ImgBB links.
          </p>
        </div>

        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="flex flex-wrap justify-end gap-3 border-t border-[#E9DDCC] pt-5">
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-lg border border-[#D5CDBD] px-5 py-3 text-sm font-semibold text-[#393B32] hover:bg-[#F3EEE3]"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-[#87947A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#737F67] disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Submit Listing"}
          </button>
        </div>
      </form>
    </div>
  );
}
