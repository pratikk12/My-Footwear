import React, { useState } from "react";
import "./App.css"; // import CSS file

const App = () => {
  const [footwearList, setFootwearList] = useState([]);
  const [newFootwear, setNewFootwear] = useState({
    name: "",
    brand: "",
    color: "",
    imageUrl: "",
  });
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewFootwear((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddFootwear = (e) => {
    e.preventDefault();
    if (
      !newFootwear.name ||
      !newFootwear.brand ||
      !newFootwear.color ||
      !newFootwear.imageUrl
    ) {
      setError("Please fill in all fields.");
      return;
    }
    setFootwearList((prev) => [
      ...prev,
      { id: Date.now(), ...newFootwear },
    ]);
    setNewFootwear({ name: "", brand: "", color: "", imageUrl: "" });
    setError(null);
  };

  const handleDeleteFootwear = (id) => {
    setFootwearList((prev) => prev.filter((shoe) => shoe.id !== id));
  };

  const placeholderImage = (w, h) =>
    `https://placehold.co/${w}x${h}?text=Image+Not+Found`;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>My Footwear Collection</h1>
        <p>Track all your favorite shoes.</p>
      </header>

      {/* Form */}
      <div className="form-container">
        <h2>Add New Footwear</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleAddFootwear} className="form-grid">
          <input
            type="text"
            name="name"
            value={newFootwear.name}
            onChange={handleChange}
            placeholder="Shoe Name"
          />
          <input
            type="text"
            name="brand"
            value={newFootwear.brand}
            onChange={handleChange}
            placeholder="Brand"
          />
          <input
            type="text"
            name="color"
            value={newFootwear.color}
            onChange={handleChange}
            placeholder="Color"
          />
          <input
            type="url"
            name="imageUrl"
            value={newFootwear.imageUrl}
            onChange={handleChange}
            placeholder="Image URL"
          />
          <button type="submit">Add Footwear</button>
        </form>
      </div>

      {/* Collection */}
      <div className="collection-container">
        <h2>My Collection ({footwearList.length})</h2>
        {footwearList.length === 0 ? (
          <p className="empty-msg">No shoes yet. Add one above!</p>
        ) : (
          <div className="grid">
            {footwearList.map((shoe) => (
              <div key={shoe.id} className="card">
                <img
                  src={shoe.imageUrl}
                  alt={shoe.name}
                  onError={(e) =>
                    (e.target.src = placeholderImage(300, 200))
                  }
                />
                <div className="card-body">
                  <h3>{shoe.name}</h3>
                  <p>Brand: {shoe.brand}</p>
                  <p>Color: {shoe.color}</p>
                  <button onClick={() => handleDeleteFootwear(shoe.id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
