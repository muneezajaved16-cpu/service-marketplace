function Services() {
  const services = [
    {
      id: 1,
      title: "Web Development",
      price: "$100"
    },
    {
      id: 2,
      title: "Graphic Design",
      price: "$50"
    },
    {
      id: 3,
      title: "Content Writing",
      price: "$30"
    },
    {
      id: 4,
      title: "SEO Service",
      price: "$80"
    }
  ];

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">
        Available Services
      </h1>

      <div className="grid md:grid-cols-2 gap-5">
        {services.map((service) => (
          <div
            key={service.id}
            className="border p-4 rounded shadow"
          >
            <h2 className="text-xl font-bold">
              {service.title}
            </h2>

            <p className="mt-2">
              Price: {service.price}
            </p>

            <button className="bg-blue-600 text-white px-3 py-2 mt-3 rounded">
              Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;