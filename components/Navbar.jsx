import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    navigate("/");
    window.location.reload();
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">

      <h1 className="font-bold text-xl">
        Service Marketplace
      </h1>

      <div className="space-x-4">

        {isLoggedIn ? (
          <>
            <Link to="/home">Home</Link>

            <Link to="/services">
              Services
            </Link>

            {role === "customer" && (
              <Link to="/customer-dashboard">
                Dashboard
              </Link>
            )}

            {role === "provider" && (
              <>
                <Link to="/provider-dashboard">
                  Dashboard
                </Link>

                <Link to="/provider-profile">
                  My Profile
                </Link>
              </>
            )}

            {role === "admin" && (
              <Link to="/admin-dashboard">
                Dashboard
              </Link>
            )}

            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/">Login</Link>

            <Link to="/register">
              Register
            </Link>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;