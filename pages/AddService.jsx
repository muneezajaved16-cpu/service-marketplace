import { useState } from "react";

function AddService() {
  const [service, setService] = useState({
    title: "",
    description: "",
    category: "",
    price: "",
    deliveryTime: "",
  });

  const handleChange = (e) => {
    setService({
      ...service,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (
      !service.title ||
      !service.description ||
      !service.category ||
      !service.price ||
      !service.deliveryTime
    ) {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem(
      "providerService",
      JSON.stringify(service)
    );

    alert("Service Added Successfully");
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">
        Add New Service
      </h1>

      <div className="max-w-xl border p-5 rounded shadow">

        <input
          type="text"
          name="title"
          placeholder="Service Title"
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <textarea
          name="description"
          placeholder="Service Description"
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          type="text"
          name="deliveryTime"
          placeholder="Delivery Time"
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Service
        </button>

      </div>
    </div>
  );
}

export default AddService;