import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

const Gallery = () => {
  const [gallery, setGallery] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [selectedImage, setSelectedImage] = useState(null); // Modal image state
  const [isModalOpen, setIsModalOpen] = useState(false);

  const galleryRef = collection(db, "gallery");

  const fetchGallery = async () => {
    const data = await getDocs(galleryRef);
    const items = data.docs.map((doc) => ({
      ...doc.data(),
      id: doc.id,
    }));
    setGallery(items);
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const handleImageClick = (item) => {
    setSelectedImage(item);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedImage(null);
    setIsModalOpen(false);
  };

  const filteredGallery = [...gallery]
    .filter((item) => {
      const s = search.toLowerCase();
      return (
        item.title.toLowerCase().includes(s) ||
        item.category.toLowerCase().includes(s)
      );
    })
    .sort((a, b) => {
      if (sort === "newest") {
        return new Date(b.date) - new Date(a.date);
      } else if (sort === "oldest") {
        return new Date(a.date) - new Date(b.date);
      } else if (sort === "az") {
        return a.title.localeCompare(b.title);
      } else if (sort === "za") {
        return b.title.localeCompare(a.title);
      }
      return 0;
    });

  return (
    <div className="gallery-container">
      <h1 className="gallery-heading">Our Gallery</h1>

      <div className="gallery-controls">
        <select
          className="sort-select"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="az">Title A-Z</option>
          <option value="za">Title Z-A</option>
        </select>
        <input
          type="text"
          className="search-bar"
          placeholder="Search by title or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredGallery.length === 0 ? (
        <p style={{ textAlign: "center", color: "#888" }}>
          No items match your search.
        </p>
      ) : (
        <div className="gallery-grid">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              className="gallery-card"
              onClick={() => handleImageClick(item)}
              style={{ cursor: "pointer" }}
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="gallery-img"
              />
              <div className="hover-overlay">
                {item.date
                  ? `${new Date(item.date).toLocaleDateString()}`
                  : "No date provided"}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && selectedImage && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              x
            </button>
            <img
              src={selectedImage.imageUrl}
              alt={selectedImage.title}
              className="modal-image"
            />
            <div className="modal-info">
              <h2>{selectedImage.title}</h2>
              <p>{selectedImage.category}</p>
              <p>
                {selectedImage.date &&
                  new Date(selectedImage.date).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
