
"use client";

import { useEffect, useState, FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";

type Category = {
  _id: string;
  name: string;
};

type Listing = {
  title: string;
  description: string;
  category: string;
  condition: string;
  price: number;
  location: string;
  images: string[];
};

export default function EditListingPage() {
  const params = useParams();
  const router = useRouter();
  const listingId = params.id as string;

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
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
    const fetchData = async () => {
      try {
        const [listingResponse, categoryResponse] = await Promise.all([
          fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/seller/listings/${listingId}`,
            { credentials: "include" }
          ),
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/categories`),
        ]);

        const listingData = await listingResponse.json();
        const categoryData = await categoryResponse.json();

        if (!listingResponse.ok) {
          throw new Error(listingData.message || "Failed to load listing.");
        }

        const listing = listingData.listing || listingData;

        setFormData({
          title: listing.title || "",
          description: listing.description || "",
          category: listing.category || "",
          condition: listing.condition || "Used",
          price: String(listing.price || ""),
          location: listing.location || "",
          images: Array.isArray(listing.images)
            ? listing.images.join("\n")
            : "",
        });

        const categoryList = Array.isArray(categoryData)
          ? categoryData
          : Array.isArray(categoryData.categories)
            ? categoryData.categories
            : Array.isArray(categoryData.data)
              ? categoryData.data
              : [];

        setCategories(categoryList);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    if (listingId) fetchData();
  }, [listingId]);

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
    setSaving(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/seller/listings/${listingId}`,
        {
          method: "PUT",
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
            images: formData.images
              .split("\n")
              .map((url) => url.trim())
              .filter(Boolean),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update listing.");
      }

      alert("Listing updated successfully!");
      router.push("/dashboard/seller/listings");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-[#D5CDBD] bg-[#FFFDF8] px-4 py-3 text-[#393B32] outline-none focus:border-[#87947A]";

  if (loading) {
    return <p className="p-6 text-[#77766D]">Loading listing...</p>;
  }

  if (error && !formData.title) {
    return <p className="p-6 text-red-600">{error}</p>;
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#393B32]">
          Edit Listing
        </h1>
        <p className="mt-2 text-sm text-[#77766D]">
          Update your product information.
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
            rows={4}
            placeholder="One image URL per line"
            className={inputClass}
            required
          />
        </div>

        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-3 border-t border-[#E9DDCC] pt-5">
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-lg border border-[#D5CDBD] px-5 py-3 text-sm font-semibold text-[#393B32]"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-[#87947A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#737F67] disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
