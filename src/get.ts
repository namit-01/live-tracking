setInterval(async () => {
  const response = await fetch("http://localhost:3000/location/1", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();
  console.log("Fetched location:", data);
}, 10000);
