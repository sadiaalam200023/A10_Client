
"use client";

import { useEffect, useState } from "react";

type Profile = {
  name: string;
  email: string;
  phone?: string;
  image?: string;
  role: string;
  businessName?: string;
  businessDescription?: string;
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    image: "",
    businessName: "",
    businessDescription: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/profile`,
          { credentials: "include" }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load profile.");
        }

        const user = data.profile;

        setProfile(user);
        setFormData({
          name: user.name || "",
          phone: user.phone || "",
          image: user.image || "",
          businessName: user.businessName || "",
          businessDescription: user.businessDescription || "",
        });
      } catch (error) {
        setMessage(
          error instanceof Error ? error.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/profile`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update profile.");
      }

      setMessage("Profile updated successfully!");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="p-8 text-[#393B32]">Loading your profile...</p>;
  }

  if (!profile) {
    return <p className="p-8 text-red-600">{message || "Unable to load profile."}</p>;
  }

  const isSeller = profile.role === "seller";

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-[#393B32]">
        My Profile
      </h1>
      <p className="mt-2 text-[#77766D]">
        View and update your personal information.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-6 space-y-5 rounded-xl border border-[#E9E1D3] bg-[#FFFDF8] p-6"
      >
        <div>
          <label className="mb-2 block font-medium text-[#393B32]">
            Full Name
          </label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-[#D8D0C2] bg-white p-3 outline-none focus:border-[#87947A]"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium text-[#393B32]">
            Email Address
          </label>
          <input
            value={profile.email}
            readOnly
            className="w-full rounded-lg border border-[#D8D0C2] bg-[#F3EEE3] p-3 text-[#77766D]"
          />
          <p className="mt-1 text-xs text-[#77766D]">
            Email address cannot be changed here.
          </p>
        </div>

        <div>
          <label className="mb-2 block font-medium text-[#393B32]">
            Phone Number
          </label>
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            className="w-full rounded-lg border border-[#D8D0C2] bg-white p-3 outline-none focus:border-[#87947A]"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium text-[#393B32]">
            Profile Picture URL
          </label>
          <input
            name="image"
            type="url"
            value={formData.image}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
            className="w-full rounded-lg border border-[#D8D0C2] bg-white p-3 outline-none focus:border-[#87947A]"
          />
        </div>

        {isSeller && (
          <>
            <hr className="border-[#E9E1D3]" />

            <h2 className="text-lg font-semibold text-[#393B32]">
              Business Information
            </h2>

            <div>
              <label className="mb-2 block font-medium text-[#393B32]">
                Business Name
              </label>
              <input
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#D8D0C2] bg-white p-3 outline-none focus:border-[#87947A]"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-[#393B32]">
                Business Description
              </label>
              <textarea
                name="businessDescription"
                value={formData.businessDescription}
                onChange={handleChange}
                rows={4}
                className="w-full rounded-lg border border-[#D8D0C2] bg-white p-3 outline-none focus:border-[#87947A]"
              />
            </div>
          </>
        )}

        {message && (
          <p className="text-sm text-[#687D5B]">{message}</p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-[#87947A] px-6 py-3 font-semibold text-white transition hover:bg-[#718166] disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
