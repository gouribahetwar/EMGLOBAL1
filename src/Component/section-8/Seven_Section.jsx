import React from "react";


export const Seven_Section = () => {
  const steps = [
    {
      id: 1,
      title: "Instant Alerts",
      description:
      "Get real-time transaction notifications for complete transparency.",
    },
    {
      id: 2,
      title: "Card Control",
      description:
      "Freeze/unfreeze your card anytime in the EMGT mobile app..",
    },
    {
      id: 3,
      title: "Fraud Protection",
      description:
      "Advanced security measures and 24/7 customer support.",
    },
  
  ];

  return (
    <section className="six-section">
      <h1>Security & Control</h1>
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
