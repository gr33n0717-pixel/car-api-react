import { Link, useNavigate, useParams } from "react-router-dom";
import { getCars, getCarByVin } from "../data/CarsData";
import { useEffect, useState, useRef } from "react";
import "../styles/CarInfo.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import Loading from "../components/Loading";
import notfound from "../../assets/notfound.svg";

const CarInfo = () => {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const listRef = useRef(null);
  const [recommended, setRecommended] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadCar() {
      try {
        const carDetails = await getCarByVin(id);
        const cars = await getCars();

        setCar(carDetails);

        const others = cars.filter((c) => String(c.id) !== id);
        const shuffled = [...others].sort(() => Math.random() - 0.5);

        setRecommended(shuffled.slice(0, 4));
      } catch (error) {
        console.error("Error loading car:", error);
        setCar(null);
      } finally {
        setLoading(false);
      }
    }
    loadCar();
  }, [id]);

  if (!loading && !car) {
    return (
      <>
        <button onClick={() => navigate("/findcar")} className="back__cars">
          <FontAwesomeIcon icon={faArrowLeft} />
          Return
        </button>
        <div id="invalid__search" className="not__found">
          <img src={notfound} alt="not__found--img" />
          <h2>Car Not Found.</h2>
        </div>
      </>
    );
  }
  return (
    <div className="car__main">
      <div className="car__info--container">
        {!loading ? (
          <>
            <button onClick={() => navigate("/findcar")} className="back__cars">
              <FontAwesomeIcon icon={faArrowLeft} />
              Search
            </button>

            <div className="car__poster--img">
              <img src={car.url} alt={car.title} />
              <h3>{car.title}</h3>
            </div>

            <div className="car__info--content">
              <h3>
                ${car.price.toLocaleString()} or $
                {car.monthlyPayment.toLocaleString()} Monthly
              </h3>
              <ul>
                {car.description.split(" • ").map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="car__nav">
              <button onClick={() => navigate(-1)} className="prev__car">
                <FontAwesomeIcon icon={faArrowLeft} />
                Prev Car
              </button>
              <button onClick={() => navigate(+1)} className="last__car">
                Last Car
                <FontAwesomeIcon icon={faArrowRight} />
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="skeleton skeleton__back" />
            <div className="car__poster--img">
              <div className="skeleton skeleton__img" />
              <div className="skeleton skeleton__title" />
            </div>
            <div className="car__info--content">
              <div className="skeleton skeleton__price" />
              <div className="skeleton skeleton__line" />
              <div className="skeleton skeleton__line" />
              <div className="skeleton skeleton__line" />
            </div>
            <div className="car__nav">
              <div className="skeleton skeleton__btn" />
              <div className="skeleton skeleton__btn" />
            </div>
          </>
        )}
      </div>

      <div className="recommended__cars--list" ref={listRef}>
        {!loading
          ? recommended.map((rec) => (
              <Link key={rec.id} to={`/carinfo/${rec.id}`}>
                <img
                  className="recommended__img"
                  src={rec.url}
                  alt={rec.title}
                />
                <h3 className="recommended__title">{rec.title}</h3>
              </Link>
            ))
          : Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="skeleton skeleton__rec" />
            ))}
      </div>
    </div>
  );
};

export default CarInfo;
