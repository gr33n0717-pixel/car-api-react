import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import FindCar from "./pages/FindCar";
import CarInfo from "./pages/CarInfo";
import FindAnime from "./pages/FindAnime";
import AnimeInfo from "./pages/AnimeInfo";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/findcar" element={<FindCar />} />
        <Route path="/carinfo/:id" element={<CarInfo />} />
        <Route path="/findanime" element={<FindAnime />} />
        <Route path="/anime/:id" element={<AnimeInfo />} />
      </Routes>
    </>
  );
}

export default App;
