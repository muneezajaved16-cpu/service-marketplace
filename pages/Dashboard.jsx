import CustomerDashboard from "./CustomerDashboard";
import ProviderDashboard from "./ProviderDashboard";
import AdminDashboard from "./AdminDashboard";

function Dashboard() {

  const role = localStorage.getItem("role");

  if (role === "customer") {
    return <CustomerDashboard />;
  }

  if (role === "provider") {
    return <ProviderDashboard />;
  }

  if (role === "admin") {
    return <AdminDashboard />;
  }

  return (
    <h1 className="text-center mt-10">
      No Dashboard Found
    </h1>
  );
}

export default Dashboard;