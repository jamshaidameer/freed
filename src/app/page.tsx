"use client";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const userGrowth = [
  { name: "Mon", users: 40 },
  { name: "Tue", users: 75 },
  { name: "Wed", users: 120 },
  { name: "Thu", users: 90 },
  { name: "Fri", users: 140 },
  { name: "Sat", users: 110 },
  { name: "Sun", users: 160 },
];

const revenueData = [
  { name: "Jan", revenue: 4000 },
  { name: "Feb", revenue: 3500 },
  { name: "Mar", revenue: 5200 },
  { name: "Apr", revenue: 6100 },
  { name: "May", revenue: 7000 },
  { name: "Jun", revenue: 8200 },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white shadow-lg">
        <div className="px-6 py-6 text-2xl font-bold text-blue-600">ProDash</div>
        <nav className="flex-1 px-4 space-y-3 text-gray-700">
          <p className="cursor-pointer hover:bg-blue-100 p-2 rounded-lg">🏠 Dashboard</p>
          <p className="cursor-pointer hover:bg-blue-100 p-2 rounded-lg">📊 Analytics</p>
          <p className="cursor-pointer hover:bg-blue-100 p-2 rounded-lg">🛒 Sales</p>
          <p className="cursor-pointer hover:bg-blue-100 p-2 rounded-lg">👥 Users</p>
          <p className="cursor-pointer hover:bg-blue-100 p-2 rounded-lg">⚙️ Settings</p>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
          <input
            type="text"
            placeholder="🔍 Search..."
            className="px-4 py-2 rounded-lg border border-gray-300 w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex items-center gap-4">
            <span className="text-gray-600">Hello, <b>Jamshaid</b></span>
            <img
              src="a1.jpg"
              alt="avatar"
              className="w-10 h-10 rounded-full border"
            />
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6">
          {/* Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-gray-700">👥 Total Users</h3>
              <p className="text-3xl font-bold text-blue-600 mt-2">24,560</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-gray-700">💰 Revenue</h3>
              <p className="text-3xl font-bold text-green-600 mt-2">$75.4k</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-gray-700">📦 Orders</h3>
              <p className="text-3xl font-bold text-purple-600 mt-2">1,245</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-lg font-semibold text-gray-700">📈 Growth</h3>
              <p className="text-3xl font-bold text-yellow-500 mt-2">+23%</p>
            </div>
          </div>

          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-xl font-bold text-gray-800 mb-4">📊 User Growth</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={userGrowth}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="users"
                    stroke="#2563eb"
                    strokeWidth={3}
                    dot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-xl font-bold text-gray-800 mb-4">💰 Monthly Revenue</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Tasks / Notifications */}
          <div className="mt-12 grid lg:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-bold text-gray-800 mb-4">📝 Tasks</h3>
              <ul className="space-y-3 text-gray-600">
                <li>✅ Fix login bug</li>
                <li>🔄 Update dashboard UI</li>
                <li>🚀 Deploy new version</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-bold text-gray-800 mb-4">🔔 Notifications</h3>
              <ul className="space-y-3 text-gray-600">
                <li>👤 New user registered</li>
                <li>💰 Payment received</li>
                <li>📦 New order placed</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
