import API from "../services/api";
import { useEffect, useState } from "react";

function Recommend() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    API.post("/recommend", {
      user_vector: [5,4,2,1,0]
    }).then(res => setMovies(res.data));
  }, []);

  return (
    <>
      <h2>Recommended Movies</h2>
      <ul>
        {movies.map((m,i)=><li key={i}>Movie ID: {m}</li>)}
      </ul>
    </>
  );
}

export default Recommend;
