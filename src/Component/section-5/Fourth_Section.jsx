import React from "react";
import "./Fourth_Section.css";
import { FaPlaneDeparture, FaDollarSign, FaHotel } from "react-icons/fa";
import vipImg from "../../assets/img-r.webp";
import { motion } from "framer-motion";

export const Fourth_Section = () => {
  const features = [
    {
      id: 1,
      icon: <FaPlaneDeparture />,
      text: "Complimentary airport lounge ",
    },
    {
      id: 2,
      icon: <FaDollarSign />,
      text: "Zero foreign transaction fees",
    },
    {
      id: 3,
      icon: <FaHotel />,
      text: "Exclusive hotel and flight offers",
    },
  ];

  return (
    <section className="vip-section">
      {/* Left side text + features */}
      <motion.div
        className="vip-text"
        initial={{ x: -100, opacity: 0 }}   // 👈 from left
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <h2>Travel Like a VIP</h2>
        {features.map((feature) => (
          <div key={feature.id} className="feature">
            {feature.icon}
            <span>{feature.text}</span>
          </div>
        ))}
      </motion.div>

      {/* Right side image */}
      <motion.div
        className="vip-image"
        initial={{ y: 120, opacity: 0 }}   // 👈 from bottom
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        viewport={{ once: true }}
      >
        <img src={vipImg} alt="VIP Travel Lounge" />
      </motion.div>
    </section>
  );
};
