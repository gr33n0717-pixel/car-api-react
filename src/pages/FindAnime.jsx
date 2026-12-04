import React, { useState } from "react";
import CarNav from "../components/CarNav";
import Search from "../components/Search";
import { AnimeData } from "../data/AnimeData";
import { useNavigate, useSearchParams } from "react-router-dom";
import Loading from "../components/Loading";
import "../styles/Anime.css";


const FindAnime = () => {
  const [searchParams] = useSearchParams();
  const initial = searchParams.get("search") ?? "";

  const [query, setQuery] = useState(initial);
  const [text, setText] = useState(initial);
  const [animeCount, setAnimeCount] = useState(0);
  const [animeLoading, setAnimeLoading] = useState(false);

  const navigate = useNavigate()

  const handleReset = () => {
    setQuery("");
    setText("");
  };

  const handleSearch = (value) =>
    value === "" ? handleReset() : setQuery(value);

  return (
    <>
      <CarNav>
        <div className="browse__cars">
          <h1>Browse Anime</h1>
          <div className="input__wrap">
            <Search
              onSearch={handleSearch}
              text={text}
              onTextChange={setText}
            />
          </div>
        </div>
        <div className="backdrop__img anime__backdrop"></div>
      </CarNav>

      <section id="search">
        <h1 className="search__results">
          Search results for: <span className="purple">{query}</span>
        </h1>

        {animeLoading && <Loading message="Searching for anime" />}

        <AnimeData
          animeQuery={query}
          onResults={setAnimeCount}
          onLoadingChange={setAnimeLoading}
          showResults={animeCount}
        />
        {!animeLoading &&  <button className="back__btn--cars" onClick={() => navigate('/findcar')}>Back to cars</button>}
     
      </section>
    </>
  );
};

export default FindAnime;
