import { useState } from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Dummy database (can be replaced with backend)
const assets = [
  { id: 1, name: "Server 01", status: "Active", location: "Data Center A" },
  { id: 2, name: "Router 15", status: "Inactive", location: "HQ Office" },
  { id: 3, name: "Laptop 203", status: "Active", location: "Remote" },
];

function Dashboard() {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
      {assets.map((asset) => (
        <Card key={asset.id} className="shadow-lg rounded-2xl">
          <CardContent className="p-4">
            <h2 className="text-xl font-semibold">{asset.name}</h2>
            <p>Status: {asset.status}</p>
            <p>Location: {asset.location}</p>
            <Button className="mt-3">View Details</Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function AddAsset() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("Active");
  const [location, setLocation] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Asset Added: ${name}, ${status}, ${location}`);
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <Card className="shadow-xl p-6">
        <h2 className="text-xl font-bold mb-4">Add Asset</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Asset Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2 border rounded mb-3"
            required
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full p-2 border rounded mb-3"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full p-2 border rounded mb-3"
            required
          />
          <Button type="submit" className="w-full">Save Asset</Button>
        </form>
      </Card>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="p-6 bg-gray-50 min-h-screen">
        <nav className="flex gap-6 mb-6">
          <Link to="/" className="font-semibold">Dashboard</Link>
          <Link to="/add" className="font-semibold">Add Asset</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add" element={<AddAsset />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
