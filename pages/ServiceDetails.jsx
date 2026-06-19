import { useNavigate } from "react-router-dom";

function ServiceDetails() {

  const navigate = useNavigate();

  const handleRequest = () => {
    alert("Service Request Submitted Successfully");
    navigate("/customer-dashboard");
  };

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-4">
        Website Development
      </h1>

      <p>
        Professional website using React and Node.js
      </p>

      <p className="mt-3">
        Category: Web Development
      </p>

      <p>
        Price: $300
      </p>

      <p>
        Delivery Time: 7 Days
      </p>

      <p className="mt-4">
        Rating: ⭐⭐⭐⭐⭐
      </p>

      <button
        onClick={handleRequest}
        className="bg-blue-600 text-white px-5 py-2 rounded mt-4"
      >
        Submit Request
      </button>

    </div>
  );
}

export default ServiceDetails;