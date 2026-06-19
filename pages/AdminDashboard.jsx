function AdminDashboard() {
  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-5">
        Admin Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-5">

        <div className="bg-blue-100 p-5 rounded">
          <h2 className="font-bold">Total Users</h2>
          <p className="text-2xl">120</p>
        </div>

        <div className="bg-green-100 p-5 rounded">
          <h2 className="font-bold">Total Services</h2>
          <p className="text-2xl">45</p>
        </div>

        <div className="bg-yellow-100 p-5 rounded">
          <h2 className="font-bold">Total Projects</h2>
          <p className="text-2xl">78</p>
        </div>

        <div className="bg-red-100 p-5 rounded">
          <h2 className="font-bold">Providers</h2>
          <p className="text-2xl">25</p>
        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;