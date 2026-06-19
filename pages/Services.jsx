import { Link } from "react-router-dom";
import { useState } from "react";

function Services() {
  const providerService = JSON.parse(
    localStorage.getItem("providerService")
  );

  const [search, setSearch] = useState("");

  const [services, setServices] = useState([
    {
      id: 1,
      provider: "Ahmed",
      title: "Website Development",
      category: "Web Development",
      price: "$300",
    },
    {
      id: 2,
      provider: "Sara",
      title: "Logo Design",
      category: "Graphic Design",
      price: "$100",
    },
    {
      id: 3,
      provider: "Ali",
      title: "Content Writing",
      category: "Writing",
      price: "$80",
    },
    {
      id: 4,
      provider: "Hina",
      title: "Social Media Management",
      category: "Marketing",
      price: "$200",
    },
    ...(providerService
      ? [
          {
            id: 5,
            provider: "Current Provider",
            title: providerService.title,
            category: providerService.category,
            price: `$${providerService.price}`,
          },
        ]
      : []),
  ]);

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this service?"
    );

    if (!confirmDelete) return;

    const updatedServices = services.filter(
      (service) => service.id !== id
    );

    setServices(updatedServices);
  };

  const filteredServices = services.filter(
    (service) =>
      service.title
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      service.category
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-5">
        Available Services
      </h1>

      {/* Search Box */}
      <input
        type="text"
        placeholder="Search Service..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-3 w-full mb-5 rounded"
      />

      <div className="grid md:grid-cols-2 gap-5">

        {filteredServices.length > 0 ? (
          filteredServices.map((service) => (
            <div
              key={service.id}
              className="border p-5 rounded shadow"
            >
              <h2 className="text-xl font-bold">
                {service.title}
              </h2>

              <p>Provider: {service.provider}</p>

              <p>Category: {service.category}</p>

              <p>Price: {service.price}</p>

              <div className="flex gap-3 mt-3">

                <Link to="/service-details">
                  <button className="bg-blue-600 text-white px-4 py-2 rounded">
                    View Details
                  </button>
                </Link>

                <button
                  onClick={() =>
                    handleDelete(service.id)
                  }
                  className="bg-red-600 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>

              </div>
            </div>
          ))
        ) : (
          <p className="text-red-500">
            No Service Found
          </p>
        )}

      </div>
    </div>
  );
}

export default Services;