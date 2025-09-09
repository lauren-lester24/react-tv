import "./episodes.css";

/** Details about the selected episode */
export default function EpisodeDetails({ episode }) {
  if (!episode) {
    return (
      <section className="episode-details">
        <h2>Epidode Details</h2>
        <p>Select an Episode to Learn More.</p>
      </section>
    );
  }

  return (
    <section className="episode-details">
      
      <h2>Episode {episode.number}</h2>
      <h3>{episode.title}</h3>
      <p>{episode.description}</p>
      <button type="button">Watch now</button>
    </section>
  );
}
