import React from "react";
import "./First_Section.css";
import { FaHome, FaShoppingCart, FaPlane, FaGift } from "react-icons/fa";

export const First_Section = () => {
  const cardsData = [
    {
      id: 1,
      icon: <FaHome size={24} color="white" />,
      title: "Everyday Shopping",
      description:
        "Earn rewards on groceries, gas, and daily purchases with instant EMGT token cashback.",
    },
    {
      id: 2,
      icon: <FaShoppingCart size={24} color="white" />,
      title: "Instant Rewards",
      description:
        "Get rewarded instantly with EMGT tokens every time you shop, travel, or pay bills.",
    },
    {
      id: 3,
      icon: <FaPlane size={24} color="white" />,
      title: "Travel Benefits",
      description:
        "Enjoy exclusive deals on flights, hotels, and experiences while earning cashback on every trip.",
    },
   
  ];

  return (
    <>
      <section className="cards-section">
        <div className="cards-head">
          <h2>From Everyday Shopping to Global Adventures</h2>
          <p>
            Your EMGT Card is accepted anywhere Visa/Mastercard is. Shop, travel,
            dine – earn rewards every step of the way.
          </p>
        </div>
      </section>

      <section className="cards">
        {cardsData.map((card) => (
          <div key={card.id} className="card">
            <div className="icon">{card.icon}</div>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </div>
        ))}
      </section>
    </>
  );
};
