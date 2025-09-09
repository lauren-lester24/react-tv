import "./shows.css";
import EpisodeList from "../episodes/EpisodeList"
import EpisodeDetails from "../episodes/EpisodeDetails"
import { useState } from "react";


/** Allows users to browse through the episodes of the given show */
export default function ShowDetails({show}) {

const [selectedEpisode, setSelectedEpisode] = useState(null);

if(!show) {
  return (
    <section className="show-empty">
      <h2>Please select a show to learn more.</h2>
    </section>
  );
}

  return (
    <section className="show-details">
      <header className="show-header">
        <div>
          <h2 className="show-title"></h2>
          <EpisodeList
            name={show.name}
            episodes={show.episodes}
            selectedEpisode={selectedEpisode}
            setSelectedEpisode={setSelectedEpisode}
          />
        </div>
      </header>

      <div className="show-grid">
      
       <EpisodeDetails episode={selectedEpisode}
          
        />
      </div>
    </section>
  );
}

