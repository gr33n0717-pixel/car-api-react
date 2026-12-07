
const AUTODEV_API_URL = "https://api.auto.dev";

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed." });
  }

  try {
    if (!process.env.AUTODEV_API_KEY) {
      return res.status(500).json({
        error: "Auto.dev API key is missing.",
      });
    }

    const searchQuery = req.query.search?.trim();
    const limit = req.query.limit || "10";

    async function fetchListings(searchField) {
      const url = new URL(`${AUTODEV_API_URL}/listings`);

      url.searchParams.set("limit", limit);

      if (searchQuery && searchField) {
        url.searchParams.set(searchField, searchQuery);
      }

      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${process.env.AUTODEV_API_KEY}`,
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to retrieve listings.");
      }

      return data;
    }

    if (!searchQuery) {
      const data = await fetchListings();
      return res.status(200).json(data);
    }

    const [makeResults, modelResults] = await Promise.all([
      fetchListings("vehicle.make"),
      fetchListings("vehicle.model"),
    ]);

    const combinedResults = [
      ...(makeResults.data || []),
      ...(modelResults.data || []),
    ];

    const uniqueCars = [
      ...new Map(
        combinedResults.map((car) => [car.vin, car])
      ).values(),
    ];

    return res.status(200).json({ data: uniqueCars });
  } catch (error) {
    console.error("Vehicle listings error:", error.message);

    return res.status(500).json({
      error: "Unable to retrieve vehicle listings.",
    });
  }
};
