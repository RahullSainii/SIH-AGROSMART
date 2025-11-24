import { useState } from "react";

export default function ControlPanel() {
  const [roverStatus, setRoverStatus] = useState("Stopped");
  const [irrigation, setIrrigation] = useState(false);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold mb-4">🕹️ Control Panel</h1>

      {/* Rover Status */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">🚜 Rover Control</h2>
        <p className="mb-4">
          Status:{" "}
          <span
            className={`ml-2 font-bold ${
              roverStatus === "Running" ? "text-green-600" : "text-red-600"
            }`}
          >
            {roverStatus}
          </span>
        </p>
        <div className="space-x-4">
          <button
            onClick={() => setRoverStatus("Running")}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg shadow"
          >
            ▶️ Start Rover
          </button>
          <button
            onClick={() => setRoverStatus("Stopped")}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow"
          >
            ⏹️ Stop Rover
          </button>
        </div>
      </div>


      {/* Irrigation */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">💧 Irrigation Control</h2>
        <p className="mb-4">Irrigation: 
          <span className={`ml-2 font-bold ${irrigation ? "text-green-600" : "text-gray-600"}`}>
            {irrigation ? "Active" : "Inactive"}
          </span>
        </p>
        <button
          onClick={() => setIrrigation(!irrigation)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg shadow"
        >
          {irrigation ? "🛑 Stop Irrigation" : "💧 Start Irrigation"}
        </button>
      </div>

      {/* Manual Overrides */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">⚡ Manual Overrides</h2>
        <div className="space-x-4">
          <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg shadow">
            🔔 Send Alert
          </button>
          <button className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg shadow">
            🔄 Reset System
          </button>
        </div>
      </div>
    </div>
  );
}
