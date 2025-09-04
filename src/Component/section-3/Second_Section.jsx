import React, { useEffect, useRef, useState } from "react";
import "./Second_Section.css";
import { FaPercent, FaStar, FaBolt } from "react-icons/fa";
import rewardImg from "../../assets/Container.png";

export const Second_Section = () => {
  const textRef = useRef(null);
  const imgRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 } // trigger when 20% visible
    );

    if (textRef.current) observer.observe(textRef.current);
    if (imgRef.current) observer.observe(imgRef.current);

    return () => {
      if (textRef.current) observer.unobserve(textRef.current);
      if (imgRef.current) observer.unobserve(imgRef.current);
    };
  }, []);

  const rewardsData = [
    {
      id: 1,
      icon: <FaPercent />,
      title: "Up to 6.5% Cashback",
      description:
        "Earn EMGT tokens with every purchase, with rates that beat traditional cards.",
    },
    {
      id: 2,
      icon: <FaStar />,
      title: "Partner Rewards",
      description:
        "Get boosted rewards for travel, dining, and partner brand purchases.",
    },
    {
      id: 3,
      icon: <FaBolt />,
      title: "Instant Credits",
      description:
        "Rewards credited instantly to your EMGT Wallet, no waiting periods.",
    },
  ];

  return (
    <section className="img-text">
      {/* Left side text */}
      <div
        ref={textRef}
        className={`icon-text ${isVisible ? "animate-left" : ""}`}
      >
        <h2>Reward Power – Instantly</h2>
        <div className="container">
          {rewardsData.map((reward) => (
            <div key={reward.id} className="item">
              <div className="heading-block">
                <div className="icon1">{reward.icon}</div>
                <h3>{reward.title}</h3>
              </div>
              <p>{reward.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right side image */}
      <div
        ref={imgRef}
        className={`only-img vip-img ${isVisible ? "animate-right" : ""}`}
      >
        <img src={rewardImg} alt="Rewards Preview" />
      </div>
    </section>
  );
};
