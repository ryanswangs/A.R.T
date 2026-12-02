import React, { useState, useEffect } from "react";
import "./../artCss/Home/Gallery.css";

// Swap these for your own artworks. Put local images in /public/images
// and use paths like "/images/my-painting.jpg".
const artworks = [
  {
    id: 1,
    title: "Low Tide",
    artist: "Maren Solberg",
    category: "Painting",
    year: 2024,
    img: "https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Correspondence",
    artist: "Femi Adebayo",
    category: "Drawing",
    year: 2023,
    img: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Standing Water",
    artist: "Iris Kowalczyk",
    category: "Sculpture",
    year: 2025,
    img: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Blue Hour",
    artist: "Maren Solberg",
    category: "Painting",
    year: 2022,
    img: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Field Notes",
    artist: "Femi Adebayo",
    category: "Drawing",
    year: 2024,
    img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Salt Figure",
    artist: "Iris Kowalczyk",
    category: "Sculpture",
    year: 2023,
    img: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?q=80&w=900&auto=format&fit=crop",
  },
];

const categories = ["All", ...new Set(artworks.map((a) => a.category))];

function Gallery() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null); // the artwork open in the lightbox

  const visible =
    filter === "All" ? artworks : artworks.filter((a) => a.category === filter);

  // Close the lightbox with the Escape key
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <main className="gallery-page">
      <header className="gallery-intro">
        <h1>Gallery</h1>
        <p>A selection of works from our artists. Click any piece to view it larger.</p>
      </header>

      <div className="gallery-filters" role="group" aria-label="Filter by category">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`gallery-filter ${filter === cat ? "active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <section className="gallery-grid">
        {visible.map((art) => (
          <figure key={art.id} className="gallery-card">
            <button
              className="gallery-card-btn"
              onClick={() => setSelected(art)}
              aria-label={`View ${art.title} by ${art.artist}`}
            >
              <img src={art.img} alt={`${art.title} by ${art.artist}`} loading="lazy" />
            </button>
            <figcaption>
              <span className="gallery-title">{art.title}</span>
              <span className="gallery-meta">
                {art.artist}, {art.year}
              </span>
            </figcaption>
          </figure>
        ))}
      </section>

      {selected && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <div className="gallery-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <img src={selected.img} alt={`${selected.title} by ${selected.artist}`} />
            <p>
              <strong>{selected.title}</strong>
              <br />
              {selected.artist}, {selected.year} · {selected.category}
            </p>
            <button className="gallery-close" onClick={() => setSelected(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default Gallery;