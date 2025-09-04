import React from "react";
import "./Six_Section.css";

export const Six_Section = () => {
  const steps = [
    {
      id: 1,
      title: "Sign Up & Verify",
      description:
        "Create your EMGT account and complete KYC verification process.",
    },
    {
      id: 2,
      title: "Select Your Tier",
      description:
        "Choose a staking or subscription plan that fits your lifestyle.",
    },
    {
      id: 3,
      title: "Activate Your Card",
      description:
        "Use your virtual card instantly, receive your physical card soon after.",
    },
    {
      id: 4,
      title: "Spend & Earn",
      description:
        "Get cashback, perks, and bonuses with every transaction you make.",
    },
  ];

  return (
    <section className="six-section">
      <h1>How It Works</h1>
      <div className="Numeric-card">
        {steps.map((step) => (
          <div key={step.id} className="Nmbr-card">
            <div className="Nmbr-icon">
              <h2>{step.id}</h2>
            </div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
