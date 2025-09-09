/**
 * React TV is an web streaming platform that allows users to browse
 * through the episodes of a variety of different shows.
 */
import { useState } from "react";
import { tvShows } from "./shows/data.js";
import ShowSelection from "./shows/ShowSelection.jsx";
import ShowDetails from "./shows/ShowDetails.jsx";

import "./index.css"
import "./shows/shows.css"
import "./episodes/episodes.css"


export default function App() {
  const [shows, setShows] = useState(tvShows);
  const [selectedShow, setSelectedShow] = useState(null);
  console.log(selectedShow);

  return (
    <>
      <header>
        <p>React TV</p>
        <ShowSelection 
        shows={shows}
        selectedShow={selectedShow}
        setSelectedShow={setSelectedShow}
        />
      </header>
      <main>
        <ShowDetails show={selectedShow} />
      </main>
    </>
  );
}
