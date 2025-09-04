import React from "react";
// import "./Third_Section.css";
import { FaHome, FaShoppingCart, FaPlane, FaGift } from "react-icons/fa";

export const Third_Section = () => {
  const cardsData = [
    {
      id: 1,
      icon: <FaHome size={24} color="white" />,
      title: "Streaming Perks",
      description:
        "Free or discounted subscriptions for top streaming platforms.",
    },
    {
      id: 2,
      icon: <FaShoppingCart size={24} color="white" />,
      title: "Dining Offers",
      description:
        "Special dining offers with partner restaurants worldwide..",
    },
    {
      id: 3,
      icon: <FaPlane size={24} color="white" />,
      title: "Exclusive Access",
      description:
        "Event and experience access before anyone else..",
    },
   
   
  ];

  return (
    <>
      <section className="cards-section">
        <div className="cards-head">
          <h2>Lifestyle Benefits You'll Love</h2>
          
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
