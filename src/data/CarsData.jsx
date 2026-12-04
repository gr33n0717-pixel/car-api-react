let cachedCars = null;

import car1 from '../../assets/toyota-1.jfif'
import car2 from '../../assets/toyota-2.jfif'
import car3 from '../../assets/toyota-3.jfif'
import car4 from '../../assets/toyota-4.jfif'
import car5 from '../../assets/toyota-5.jfif'
import car6 from '../../assets/toyota-6.jfif'
import car7 from '../../assets/honda-1.jfif'
import car8 from '../../assets/honda-2.jfif'
import car9 from '../../assets/honda-3.jfif'
import car10 from '../../assets/honda-4.jfif'
import car11 from '../../assets/honda-5.jfif'
import car12 from '../../assets/honda-6.jfif'
import car13 from '../../assets/acura-1.jfif'
import car14 from '../../assets/acura-2.png'
import car15 from '../../assets/acura-3.jfif'
import car16 from '../../assets/acura-4.jpg'
import car17 from '../../assets/acura-5.jfif'
import car18 from '../../assets/acura-6.jfif'
import car19 from '../../assets/lexus-1.jfif'
import car20 from '../../assets/lexus-2.jfif'
import car21 from '../../assets/lexus-3.jfif'
import car22 from '../../assets/lexus-4.jfif'
import car23 from '../../assets/lexus-5.jfif'
import car24 from '../../assets/lexus-6.jfif'



export function getCars() {
  if (cachedCars) {
    return Promise.resolve(cachedCars);
  }

  return new Promise((resolve) => {
    setTimeout(() => {
      const cars = [
        {
          id: 1,
          title: "Toyota GR GX 2026",
          url: car1,
          mileage: "40,500",
          type: "Coupe",
          transmission: "Automatic",
          price: 100000,
          monthlyPayment: 1782,
          feat: [
            "Performance-focused handling and responsive acceleration",
            "Automatic transmission",
            "Sports-coupe styling and track-inspired engineering",
          ],
        },
        {
          id: 2,
          title: "Toyota Corolla GR 2023",
          url: car2,
          mileage: "68,205",
          type: "Hatchback",
          transmission: "Manual / Automatic",
          price: 50450,
          monthlyPayment: 899,
          feat: [
            "1.6L turbocharged three-cylinder engine",
            "Available manual or automatic transmission",
            "All-wheel drive with performance-focused suspension",
          ],
        },
        {
          id: 3,
          title: "Toyota Camry TRD 2018",
          url: car3,
          mileage: "11,740",
          type: "Sedan",
          transmission: "Automatic",
          price: 25795,
          monthlyPayment: 460,
          feat: [
            "2.5L four-cylinder or available 3.5L V6 engine, depending on trim",
            "Automatic transmission",
            "Spacious cabin designed for everyday comfort",
          ],
        },
        {
          id: 4,
          title: "Toyota Supra GR 2020",
          url: car4,
          mileage: "22,702",
          type: "Coupe",
          transmission: "Automatic",
          price: 40000,
          monthlyPayment: 713,
          feat: [
            "3.0L turbocharged inline-six engine",
            "Automatic transmission and rear-wheel drive",
            "Balanced chassis with sporty handling",
          ],
        },
        {
          id: 5,
          title: "Toyota Highlander 2024",
          url: car5,
          mileage: "96,996",
          type: "SUV",
          transmission: "Automatic",
          price: 5340,
          monthlyPayment: 95,
          feat: [
            "2.4L turbocharged four-cylinder engine",
            "Three-row seating with flexible cargo space",
            "Available all-wheel drive and modern safety technology",
          ],
        },
        {
          id: 6,
          title: "Toyota Tacoma 2016",
          url: car6,
          mileage: "98,403",
          type: "Truck",
          transmission: "Manual / Automatic",
          price: 12695,
          monthlyPayment: 226,
          feat: [
            "Available 2.7L four-cylinder or 3.5L V6 engine",
            "Available four-wheel drive",
            "Practical truck bed for hauling and outdoor use",
          ],
        },
        {
          id: 7,
          title: "Honda Prelude 2026",
          url: car7,
          mileage: "90,000",
          type: "Coupe",
          transmission: "Automatic",
          price: 60000,
          monthlyPayment: 1069,
          feat: [
            "2.0L four-cylinder hybrid powertrain with two electric motors",
            "Honda S+ Shift technology",
            "Sporty handling with improved fuel efficiency",
          ],
        },
        {
          id: 8,
          title: "Honda Civic Type R 2016",
          url: car8,
          mileage: "99,999",
          type: "Hatchback",
          transmission: "Manual",
          price: 11470,
          monthlyPayment: 204,
          feat: [
            "2.0L turbocharged four-cylinder engine",
            "Six-speed manual transmission",
            "Sport-tuned suspension and performance-focused aerodynamics",
          ],
        },
        {
          id: 9,
          title: "Honda Prologue 2026",
          url: car9,
          mileage: "48,000",
          type: "SUV",
          transmission: "Automatic",
          price: 55320,
          monthlyPayment: 986,
          feat: [
            "Fully electric powertrain",
            "Available front-wheel or all-wheel drive",
            "Spacious interior with modern technology",
          ],
        },
        {
          id: 10,
          title: "Honda Accord 2018",
          url: car10,
          mileage: "48,000",
          type: "Sedan",
          transmission: "Manual / Automatic",
          price: 9999,
          monthlyPayment: 178,
          feat: [
            "Available 1.5L or 2.0L turbocharged four-cylinder engine",
            "Available manual or automatic transmission, depending on trim",
            "Spacious cabin with advanced safety technology",
          ],
        },
        {
          id: 11,
          title: "Honda Civic 2022",
          url: car11,
          mileage: "48,000",
          type: "Sedan",
          transmission: "Manual / Automatic",
          price: 1340,
          monthlyPayment: 24,
          feat: [
            "Available 2.0L four-cylinder or 1.5L turbocharged engine",
            "Available manual or automatic transmission, depending on trim",
            "Modern infotainment and safety features",
          ],
        },
        {
          id: 12,
          title: "Honda Civic Si 2023",
          url: car12,
          mileage: "48,000",
          type: "Sedan",
          transmission: "Manual",
          price: 7405,
          monthlyPayment: 132,
          feat: [
            "1.5L turbocharged four-cylinder engine",
            "Six-speed manual transmission",
            "Limited-slip differential and sport-tuned suspension",
          ],
        },
        {
          id: 13,
          title: "Acura ILX 2022",
          url: car13,
          mileage: "48,000",
          type: "Sedan",
          transmission: "Automatic",
          price: 70850,
          monthlyPayment: 1263,
          feat: [
            "2.4L naturally aspirated four-cylinder engine",
            "Eight-speed dual-clutch automatic transmission",
            "Premium interior in a compact luxury-sedan design",
          ],
        },
        {
          id: 14,
          title: "Acura Integra Type S 2025",
          url: car14,
          mileage: "48,000",
          type: "Sedan",
          transmission: "Manual",
          price: 80930,
          monthlyPayment: 1442,
          feat: [
            "2.0L turbocharged four-cylinder engine producing 320 horsepower",
            "Six-speed manual transmission",
            "Performance brakes and sport-tuned suspension",
          ],
        },
        {
          id: 15,
          title: "Acura Integra 2024",
          url: car15,
          mileage: "48,000",
          type: "Sedan",
          transmission: "Manual / Automatic",
          price: 14599,
          monthlyPayment: 260,
          feat: [
            "1.5L turbocharged four-cylinder engine",
            "Available continuously variable automatic or six-speed manual transmission",
            "Liftback design with modern infotainment",
          ],
        },
        {
          id: 16,
          title: "Acura NSX Type S 2022",
          url: car16,
          mileage: "48,000",
          type: "Coupe",
          transmission: "Automatic",
          price: 100000,
          monthlyPayment: 1782,
          feat: [
            "Twin-turbocharged 3.5L V6 hybrid powertrain",
            "Three electric motors and 600 combined horsepower",
            "All-wheel drive with lightweight construction",
          ],
        },
        {
          id: 17,
          title: "Acura ADX 2026",
          url: car17,
          mileage: "48,000",
          type: "SUV",
          transmission: "Automatic",
          price: 30999,
          monthlyPayment: 552,
          feat: [
            "1.5L turbocharged four-cylinder engine",
            "Continuously variable transmission",
            "Available all-wheel drive and practical cargo space",
          ],
        },
        {
          id: 18,
          title: "Acura MDX 2022",
          url: car18,
          mileage: "48,000",
          type: "SUV",
          transmission: "Automatic",
          price: 4980,
          monthlyPayment: 89,
          feat: [
            "Available 3.5L naturally aspirated V6 or 3.0L turbocharged V6 in Type S trim",
            "Available Super Handling All-Wheel Drive",
            "Three-row seating with an upscale interior",
          ],
        },
        {
          id: 19,
          title: "Lexus IS 350 F Sport 2021",
          url: car19,
          mileage: "48,000",
          type: "Sedan",
          transmission: "Automatic",
          price: 3970,
          monthlyPayment: 71,
          feat: [
            "3.5L naturally aspirated V6 engine producing 311 horsepower",
            "Sport-tuned suspension",
            "Luxury interior with performance-inspired styling",
          ],
        },
        {
          id: 20,
          title: "Lexus RX 350 2020",
          url: car20,
          mileage: "48,000",
          type: "SUV",
          transmission: "Automatic",
          price: 70999,
          monthlyPayment: 1265,
          feat: [
            "3.5L naturally aspirated V6 engine producing 295 horsepower",
            "Automatic transmission",
            "Quiet cabin with premium materials and spacious seating",
          ],
        },
        {
          id: 21,
          title: "Lexus LFA 2012",
          url: car21,
          mileage: "48,000",
          type: "Coupe",
          transmission: "Automatic",
          price: 100000,
          monthlyPayment: 1782,
          feat: [
            "4.8L naturally aspirated V10 engine producing 552 horsepower",
            "Six-speed automated sequential transmission",
            "Carbon-fiber construction and precision handling",
          ],
        },
        {
          id: 22,
          title: "Lexus GX 2025",
          url: car22,
          mileage: "48,000",
          type: "SUV",
          transmission: "Automatic",
          price: 32820,
          monthlyPayment: 585,
          feat: [
            "3.4L twin-turbocharged V6 engine producing 349 horsepower",
            "Ten-speed automatic transmission with full-time four-wheel drive",
            "Body-on-frame construction with available off-road equipment",
          ],
        },
        {
          id: 23,
          title: "Lexus 2023 IS 350",
          url: car23,
          mileage: "48,000",
          type: "Sedan",
          transmission: "Automatic",
          price: 12578,
          monthlyPayment: 224,
          feat: [
            "3.5L naturally aspirated V6 engine producing 311 horsepower",
            "Available rear-wheel or all-wheel drive",
            "Refined interior with advanced safety features",
          ],
        },
        {
          id: 24,
          title: "Lexus IS 500 F Sport 2022",
          url: car24,
          mileage: "48,000",
          type: "Sedan",
          transmission: "Automatic",
          price: 30995,
          monthlyPayment: 552,
          feat: [
            "5.0L naturally aspirated V8 engine producing 472 horsepower",
            "Eight-speed automatic transmission and rear-wheel drive",
            "Sport-tuned suspension with performance-focused styling",
          ],
        },
      ];

      cachedCars = cars;
      resolve(cachedCars);
    }, 2000);
  });
}

export function hasCachedCars() {
  return cachedCars !== null;
}
