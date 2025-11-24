export default function Reports() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">📑 Reports</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">🌡️ Avg Temperature</h2>
          <p className="text-2xl font-bold text-red-500">28°C</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">💧 Soil Moisture</h2>
          <p className="text-2xl font-bold text-blue-500">55%</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">🤖 Rover Activity</h2>
          <p className="text-2xl font-bold text-green-500">12 Zones Covered</p>
        </div>
      </div>
    </div>
  );
}
