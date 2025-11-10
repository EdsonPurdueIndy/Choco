import { useState } from "react";

const ChocoCards = ({ chocolates }) => {
  const [showModal, setShowModal] = useState(false);

  const handleOpenModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  return (
    <div className="choco-card">
      <img
        src={`/${chocolates.image}`} // assuming images are in public folder
        alt={chocolates.name}
        style={{
          padding: "10px 20px",
          textAlign: "center",
          background: "beige",
          width: "50px",
        }}
      />
      <h3>{chocolates.name}</h3>
      <p>{chocolates.calories} calories</p>

      <button onClick={handleOpenModal}>Show Chocolate Info</button>

      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h4>Chocolate Information</h4>
            <p>{chocolates.description}</p>
            <p>{chocolates.ingredients}</p>
            <button onClick={handleCloseModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChocoCards;
