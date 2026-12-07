import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import notfound from "../../assets/notfound.svg";

export const AnimeData = ({
  animeQuery,
  onResults,
  onLoadingChange,
  showResults,
  filter,
  onReset,
}) => {
  const [getAnime, setGetAnime] = useState([]);

  const sortedAnime = [...getAnime].sort((a, b) => {
    const dateA = a.attributes.startDate;
    const dateB = b.attributes.startDate;

    if (!dateA) return 1;
    if (!dateB) return -1;

    if (filter === "NEWEST__TO__OLDEST")
      return new Date(dateB) - new Date(dateA);
    if (filter === "OLDEST__TO__NEWEST")
      return new Date(dateA) - new Date(dateB);
    return 0;
  });

  async function fetchAnime() {
    onResults(null);
    onLoadingChange(true);

    const minWait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    try {
      const [response] = await Promise.all([
        axios.get("https://kitsu.io/api/edge/anime", {
          params: { "filter[text]": animeQuery, "page[limit]": 12 },

          timeout: 8000,
        }),
        minWait(2000),
      ]);
      setGetAnime(response.data.data);
      onResults(response.data.data.length);
    } catch (error) {
      console.error(error);
      setGetAnime([]);
      onResults(0);
    } finally {
      onLoadingChange(false);
    }
  }

  useEffect(() => {
    fetchAnime();
  }, [animeQuery]);

  return (
    <>
      {showResults > 0 && (
        <div className="anime__container">
          {sortedAnime.map((anime) => (
            <Link to={`/anime/${anime.id}`} key={anime.id}>
              <div className="anime__card">
                <img src={anime.attributes.posterImage.medium} />
                <h2>
                  {anime.attributes.titles.en ||
                    anime.attributes.canonicalTitle}
                </h2>
                <h3>{anime.attributes.startDate}</h3>
              </div>
            </Link>
          ))}
        </div>
      )}
      {showResults === 0 && (
        <div id="invalid__search" className="not__found">
          <img src={notfound} alt="not__found--img" />
          <h2 className="loading__text">No results found</h2>
          <h3 className="loading__text-sub">
            Click below to reset, or search for another anime
          </h3>
          <button className="reset__btn" onClick={onReset}>
            Reset Search
          </button>
        </div>
      )}
    </>
  );
};
