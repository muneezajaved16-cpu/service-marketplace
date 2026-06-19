import { useState } from "react";

function ProviderProfile() {

  const [profile, setProfile] = useState({
    image: "",
    skills: "",
    experience: "",
    pricing: "",
    portfolio: "",
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    localStorage.setItem(
      "providerProfile",
      JSON.stringify(profile)
    );

    alert("Profile Saved Successfully");
  };

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-5">
        Provider Profile
      </h1>

      <div className="max-w-xl border p-5 rounded">

        <input
          type="text"
          name="image"
          placeholder="Profile Picture URL"
          onChange={handleChange}
          className="border p-2 w-full mb-3"
        />

        <input
          type="text"
          name="skills"
          placeholder="Skills"
          onChange={handleChange}
          className="border p-2 w-full mb-3"
        />

        <input
          type="text"
          name="experience"
          placeholder="Experience"
          onChange={handleChange}
          className="border p-2 w-full mb-3"
        />

        <input
          type="number"
          name="pricing"
          placeholder="Pricing"
          onChange={handleChange}
          className="border p-2 w-full mb-3"
        />

        <textarea
          name="portfolio"
          placeholder="Portfolio Items"
          onChange={handleChange}
          className="border p-2 w-full mb-3"
        />

        <button
          onClick={handleSave}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save Profile
        </button>

      </div>

    </div>
  );
}

export default ProviderProfile;