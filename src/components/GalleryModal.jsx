import { useState } from "react";

export default function GalleryModal({ images, onClose }) {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prev = () => {
    setCurrent((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  return (
    <div className="modal" onClick={onClose}>
      <div
        className="modal-content viewer"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="modal-header">
          <h3>
            Image {current + 1} / {images.length}
          </h3>

          <button className="cancel-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* MAIN IMAGE */}
        <div className="viewer-body">
          <button className="nav prev" onClick={prev}>
            ‹
          </button>

          <img src={images[current]} alt="project" />

          <button className="nav next" onClick={next}>
            ›
          </button>
        </div>

        {/* THUMBNAILS */}
        <div className="thumbs">
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              className={i === current ? "active" : ""}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}