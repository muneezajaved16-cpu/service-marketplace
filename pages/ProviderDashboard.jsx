import { Link } from "react-router-dom";

function ProviderDashboard() {
  const requests =
    JSON.parse(localStorage.getItem("requests")) || [];

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-5">
        Provider Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-5">

        <div className="bg-green-100 p-5 rounded">
          <h2 className="font-bold">
            Earnings
          </h2>

          <p className="text-2xl">$1500</p>
        </div>

        <div className="bg-blue-100 p-5 rounded">
          <h2 className="font-bold">
            Active Projects
          </h2>

          <p className="text-2xl">6</p>
        </div>

        <div className="bg-yellow-100 p-5 rounded">
          <h2 className="font-bold">
            Pending Requests
          </h2>

          <p className="text-2xl">
            {requests.length}
          </p>
        </div>

        <div className="bg-purple-100 p-5 rounded">
          <h2 className="font-bold">
            My Services
          </h2>

          <p className="text-2xl">1</p>
        </div>

      </div>

      <div className="mt-8 flex gap-4">

        <Link to="/provider-profile">
          <button className="bg-green-600 text-white px-4 py-2 rounded">
            Manage Profile
          </button>
        </Link>

        <Link to="/add-service">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Add Service
          </button>
        </Link>

      </div>

    </div>
  );
}

export default ProviderDashboard;