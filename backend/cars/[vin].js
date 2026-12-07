const AUTODEV_API_URL = "https://api.auto.dev";

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "GET") {
    return res.status(405).json({
      error: "Method not allowed.",
    });
  }

  try {
    if (!process.env.AUTODEV_API_KEY) {
      return res.status(500).json({
        error: "Auto.dev API key is missing.",
      });
    }

    const { vin } = req.query;

    const response = await fetch(`${AUTODEV_API_URL}/listings/${vin}`, {
      headers: {
        Authorization: `Bearer ${process.env.AUTODEV_API_KEY}`,
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    return res.status(200).json(data);
  } catch (error) {
    console.error("Vehicle detail error:", error.message);

    return res.status(500).json({
      error: "Unable to retrieve vehicle details.",
    });
  }
};
