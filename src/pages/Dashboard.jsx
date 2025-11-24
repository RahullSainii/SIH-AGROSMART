import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

const tempData = [
  { time: "10AM", temp: 28, moisture: 70 },
  { time: "11AM", temp: 30, moisture: 65 },
  { time: "12PM", temp: 32, moisture: 60 },
  { time: "1PM", temp: 34, moisture: 55 },
  { time: "2PM", temp: 35, moisture: 50 },
];

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold mb-4">📊 Dashboard</h1>

      {/* Alerts */}
      <div className="bg-red-100 text-red-700 p-4 rounded-lg shadow">
        ⚠️ Soil moisture dropped below 30%! Trigger irrigation immediately.
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Temperature */}
        <div className="bg-white shadow rounded-lg p-4">
          <h2 className="text-lg font-semibold mb-2">🌡️ Temperature (°C)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={tempData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="temp"
                stroke="#f97316"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Moisture */}
        <div className="bg-white shadow rounded-lg p-4">
          <h2 className="text-lg font-semibold mb-2">💧 Soil Moisture (%)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={tempData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="moisture"
                stroke="#3b82f6"
                fill="#60a5fa"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
