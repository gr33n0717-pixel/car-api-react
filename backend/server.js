const path = require("path");

require("dotenv").config({
  path: path.join(__dirname, ".env"),
});

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const AUTODEV_API_URL = "https://api.auto.dev";

app.get("/api/cars", async (req, res) => {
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
        throw new Error(data.error || "Unable to retrieve vehicle listings.");
      }

      return data;
    }

    if (!searchQuery) {
      const data = await fetchListings();
      return res.json(data);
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
      ...new Map(combinedResults.map((car) => [car.vin, car])).values(),
    ];

    res.json({
      data: uniqueCars,
    });
  } catch (error) {
    console.error("Vehicle listings error:", error.message);

    res.status(500).json({
      error: "Unable to retrieve vehicle listings.",
    });
  }
});

app.get("/api/cars/:vin", async (req, res) => {
  try {
    if (!process.env.AUTODEV_API_KEY) {
      return res.status(500).json({
        error: "Auto.dev API key is missing.",
      });
    }

    const vin = req.params.vin;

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

    res.json(data);
  } catch (error) {
    console.error("Vehicle detail error:", error.message);

    res.status(500).json({
      error: "Unable to retrieve vehicle details.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
