import { Link, useNavigate, useParams } from "react-router-dom";
import { getCars } from "../data/CarsData";
import { useEffect, useState, useRef } from "react";
import "../styles/CarInfo.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import Loading from "../components/Loading";

const CarInfo = () => {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const listRef = useRef(null);
  const [recommended, setRecommended] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadCar() {
      const cars = await getCars();
      setCar(cars.find((c) => String(c.id) === id));
      setLoading(false);
      const others = cars.filter((c) => String(c.id) !== id);
      const shuffled = [...others].sort(() => Math.random() - 0.5);
      setRecommended(shuffled.slice(0, 4));
    }
    setLoading(true);
    loadCar();
  }, [id]);

  if (loading) return <Loading message="Retrieving Car Info" />;

  return (
    <>
      <div className="backdrop__img--car"></div>
      <div className="car__main">
        <div className="car__info--container">
          <button onClick={() => navigate("/findcar")} className="back__cars">
            <FontAwesomeIcon icon={faArrowLeft} />
            Search
          </button>
          <div className="car__poster--img">
            <img src={car.url} alt="" />
            <h3>{car.title}</h3>
          </div>
          <div className="car__info--content">
            <h3>
              ${car.price.toLocaleString()} or $
              {car.monthlyPayment.toLocaleString()} / Monthly
            </h3>
            <ul>
              {car.feat.map((feature, index) => (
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
        </div>

        <div className="recommended__cars--list" ref={listRef}>
          {recommended.map((rec) => (
            <Link key={rec.id} to={`/carinfo/${rec.id}`}>
              <img className="recommended__img" src={rec.url} alt="" />
              <h3 className="recommended__title">{rec.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default CarInfo;
