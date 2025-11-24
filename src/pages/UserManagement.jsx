export default function UserManagement() {
  const roles = [
    { role: "Admin", desc: "Full access to system", color: "bg-red-100 text-red-700" },
    { role: "Operator", desc: "Can control rover and irrigation", color: "bg-blue-100 text-blue-700" },
    { role: "Viewer", desc: "Read-only access to dashboard", color: "bg-green-100 text-green-700" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">👤 User Management</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {roles.map((r) => (
          <div key={r.role} className={`p-6 rounded-xl shadow ${r.color}`}>
            <h2 className="text-xl font-semibold">{r.role}</h2>
            <p>{r.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
