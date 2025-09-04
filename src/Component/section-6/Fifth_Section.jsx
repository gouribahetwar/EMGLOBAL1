import React from "react";
import "./Fifth_Section.css";
import { FaArrowRightLong } from "react-icons/fa6";
import { motion } from "framer-motion"; // 👈 install with: npm install framer-motion

export const Fifth_Section = () => {
  const tiers = [
    {
      id: 1,
      name: "Basic",
      rate: "1.5%",
      style: "basic-cardd",
      textColor: "",
      subClass: "",
    },
    {
      id: 2,
      name: "Silver",
      rate: "3.0%",
      style: "silver-cardd",
      textColor: "",
      subClass: "",
    },
    {
      id: 3,
      name: "Gold",
      rate: "4.5%",
      style: "gold-cardd",
      textColor: "",
      subClass: "",
    },
    {
      id: 4,
      name: "Platinum Elite",
      rate: "6.5%",
      style: "plat-cardd",
      textColor: "white", // override heading text color
      subClass: "plat-cardd-color", // for subtitle text
    },
  ];

  return (
    <>
      {/* Top Section */}
      <section className="Choose-Tier" id="tier">
        <h1>Choose Your Tier</h1>
        <p>
          Whether you're just starting or aiming for elite status – there's an
          EMGT Card for you.
        </p>
        <a className="color-btn" href="#">
          View Full Tier Comparison <FaArrowRightLong className="tir" />
        </a>
      </section>

      {/* Cards Section */}
      <section className="Card-Tier">
        {tiers.map((tier, index) => {
          const fromLeft = index % 2 === 0; // odd index → right, even index → left
          return (
            <motion.div
              key={tier.id}
              className={tier.style}
              initial={{ x: fromLeft ? -100 : 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="card-h3" style={{ color: tier.textColor || "" }}>
                {tier.name}
              </h3>
              <p className="card-p">{tier.rate}</p>
              <p className={tier.subClass || ""}>Cashback Rate</p>
            </motion.div>
          );
        })}
      </section>
    </>
  );
};
