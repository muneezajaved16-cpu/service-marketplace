import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="text-center mt-20">
      <h1 className="text-5xl font-bold text-blue-600">
        Service Marketplace
      </h1>

      <p className="mt-4">
        Find and book services easily.
      </p>

      <button
        onClick={() => navigate("/services")}
        className="bg-blue-600 text-white px-4 py-2 mt-5 rounded"
      >
        Explore Services
      </button>
    </div>
  );
}

export default Home;