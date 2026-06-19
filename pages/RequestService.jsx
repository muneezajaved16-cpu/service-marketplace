import { useState } from "react";
import { useNavigate } from "react-router-dom";

function RequestService() {
  const navigate = useNavigate();

  const [requirements, setRequirements] = useState("");
  const [budget, setBudget] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!requirements || !budget || !deadline) {
      alert("Please fill all fields");
      return;
    }

    const requests =
      JSON.parse(localStorage.getItem("requests")) || [];

    requests.push({
      requirements,
      budget,
      deadline,
      status: "Pending",
    });

    localStorage.setItem(
      "requests",
      JSON.stringify(requests)
    );

    alert("Request Submitted Successfully");

    navigate("/customer-dashboard");
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-5 border rounded shadow">

      <h1 className="text-3xl font-bold mb-5">
        Submit Service Request
      </h1>

      <form onSubmit={handleSubmit}>

        <textarea
          placeholder="Requirements"
          value={requirements}
          onChange={(e) =>
            setRequirements(e.target.value)
          }
          className="w-full border p-3 mb-3 rounded"
        />

        <input
          type="number"
          placeholder="Budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="w-full border p-3 mb-3 rounded"
        />

        <input
          type="date"
          value={deadline}
          onChange={(e) =>
            setDeadline(e.target.value)
          }
          className="w-full border p-3 mb-3 rounded"
        />

        <button
          type="submit"
          className="bg-green-600 text-white px-5 py-2 rounded w-full"
        >
          Submit Request
        </button>

      </form>
    </div>
  );
}

export default RequestService;