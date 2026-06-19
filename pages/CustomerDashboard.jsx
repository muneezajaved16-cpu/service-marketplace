import { Link } from "react-router-dom";

function CustomerDashboard() {
  const requests =
    JSON.parse(localStorage.getItem("requests")) || [];

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-5">
        Customer Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-5">

        <div className="bg-blue-100 p-5 rounded">
          <h2 className="font-bold">
            Active Requests
          </h2>

          <p className="text-2xl">
            {requests.length}
          </p>
        </div>

        <div className="bg-green-100 p-5 rounded">
          <h2 className="font-bold">
            Completed Projects
          </h2>

          <p className="text-2xl">0</p>
        </div>

        <div className="bg-yellow-100 p-5 rounded">
          <h2 className="font-bold">
            Reviews Given
          </h2>

          <p className="text-2xl">0</p>
        </div>

      </div>

      <div className="mt-8">
        <Link to="/services">
          <button className="bg-blue-600 text-white px-5 py-2 rounded">
            Browse Services
          </button>
        </Link>
      </div>

    </div>
  );
}

export default CustomerDashboard;