// db.js - Dummy database for YamamaTrack

// Example dataset for assets
export const assetsDB = [
  { id: 1, name: "Server 01", status: "Active", location: "Data Center A" },
  { id: 2, name: "Router 15", status: "Inactive", location: "HQ Office" },
  { id: 3, name: "Laptop 203", status: "Active", location: "Remote" },
  { id: 4, name: "Firewall 12", status: "Active", location: "Branch Office" },
  { id: 5, name: "Switch 08", status: "Inactive", location: "Warehouse" },
];

// Function to fetch all assets
export function getAssets() {
  return assetsDB;
}

// Function to add a new asset
export function addAsset(asset) {
  const newId = assetsDB.length + 1;
  const newAsset = { id: newId, ...asset };
  assetsDB.push(newAsset);
  return newAsset;
}

// Function to find an asset by ID
export function getAssetById(id) {
  return assetsDB.find((a) => a.id === id);
}

// Function to update an asset
export function updateAsset(id, updatedData) {
  const index = assetsDB.findIndex((a) => a.id === id);
  if (index !== -1) {
    assetsDB[index] = { ...assetsDB[index], ...updatedData };
    return assetsDB[index];
  }
  return null;
}

// Function to delete an asset
export function deleteAsset(id) {
  const index = assetsDB.findIndex((a) => a.id === id);
  if (index !== -1) {
    return assetsDB.splice(index, 1);
  }
  return null;
}
