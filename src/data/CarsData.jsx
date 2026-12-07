const cachedCars = new Map();

function calculateMonthlyPayment(price) {
  const downPayment = price * 0.1;
  const loanAmount = price - downPayment;

  const annualInterestRate = 0.06;
  const monthlyInterestRate = annualInterestRate / 12;

  const loanTerm = 60;

  const interestMultiplier = Math.pow(1 + monthlyInterestRate, loanTerm);

  const numerator = monthlyInterestRate * interestMultiplier;
  const denominator = interestMultiplier - 1;

  const monthlyPayment = loanAmount * (numerator / denominator);

  return Number(monthlyPayment.toFixed(2));
}

// Reusable car mapping
function mapCar(listing) {
  const vehicle = listing.vehicle;
  const retail = listing.retailListing;

  return {
    id: listing.vin,
    title: `${vehicle.year} ${vehicle.make} ${vehicle.model}`,
    url: retail.primaryImage || "",
    mileage:
      typeof retail.miles === "number"
        ? retail.miles.toLocaleString()
        : "Mileage unavailable",
    type: vehicle.bodyStyle || vehicle.type || "Unknown",
    transmission: vehicle.transmission || "Unknown",
    price: retail.price,
    monthlyPayment: calculateMonthlyPayment(retail.price),
    description: [vehicle.engine, vehicle.drivetrain, vehicle.fuel]
      .filter(Boolean)
      .join(" • "),
  };
}

// General car search
export async function getCars(query = "") {
  const searchQuery = query.trim();
  const cacheKey = searchQuery.toLowerCase();

  if (cachedCars.has(cacheKey)) {
    return cachedCars.get(cacheKey);
  }

  const params = new URLSearchParams({
    limit: "12",
  });

  if (searchQuery) {
    params.set("search", searchQuery);
  }

  const response = await fetch(
    `https://car-api-react-backend-22eqhpy12-gr33n0717-6212s-projects.vercel.app/api/cars?${params.toString()}`,
  );

  if (!response.ok) {
    throw new Error("Unable to fetch cars from the backend.");
  }

  const result = await response.json();

  if (!Array.isArray(result.data)) {
    throw new Error("Unexpected response from Auto.dev.");
  }

  const cars = result.data
    .filter(
      (listing) =>
        listing.retailListing &&
        typeof listing.retailListing.price === "number",
    )
    .map(mapCar);

  cachedCars.set(cacheKey, cars);

  return cars;
}

// Individual car lookup
export async function getCarByVin(vin) {
  const response = await fetch(
    `https://car-api-react-backend-22eqhpy12-gr33n0717-6212s-projects.vercel.app/api/cars/${vin}`,
  );

  if (!response.ok) {
    throw new Error("Unable to retrieve car details.");
  }

  const result = await response.json();

  const listing = Array.isArray(result.data)
    ? result.data[0]
    : result.data || result;

  if (
    !listing ||
    !listing.retailListing ||
    typeof listing.retailListing.price !== "number"
  ) {
    return null;
  }

  return mapCar(listing);
}

export function hasCachedCars(query = "") {
  return cachedCars.has(query.trim().toLowerCase());
}
