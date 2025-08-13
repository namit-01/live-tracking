// updateLocation.js

// Fake location data
const locations = [
  { latitude: 28.6139, longitude: 77.209 }, // Delhi
  { latitude: 19.076, longitude: 72.8777 }, // Mumbai
  { latitude: 12.9716, longitude: 77.5946 }, // Bengaluru
  { latitude: 13.0827, longitude: 80.2707 }, // Chennai
  { latitude: 26.9124, longitude: 75.7873 }, // Jaipur
];

// Function to update location
async function updateLocation(id, latitude, longitude) {
  try {
    const res = await fetch(`http://localhost:3000/location/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ latitude, longitude }),
    });

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const data = await res.json();
    console.log(`✅ Updated location ${id}:`, data);
  } catch (err) {
    console.error(`❌ Error updating location ${id}:`, err.message);
  }
}

// Update every 5 seconds with a random location
let index = 0;
setInterval(() => {
  const { latitude, longitude } = locations[index];
  updateLocation(1, latitude, longitude); // Always updating ID = 1
  index = (index + 1) % locations.length; // Loop back to start
}, 5000);
