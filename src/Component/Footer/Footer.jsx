import React from "react";
import "./Footer.css";
import logo from "../../assets/logo.png";
import facebook from "../../assets/facebook.png";
import youtube from "../../assets/youtube.png";
import twitter from "../../assets/twitter.png";
import telegram from "../../assets/telegram.png";

export const Footer = () => {
  const features = ["Rewards+", "Tier Upgrade", "Earn Cashback", "On-chain Staking", "Pay with EMGT"];
  const learn = [
    "EMGT University",
    "Market Insights",
    "Glossary",
    "What is EMGT?",
    "What is Blockchain?",
    "How to Buy EMGT Tokens",
  ];
  const contact = ["Address", "Email", "Phone"];

  const socialLinks = [
    { img: facebook, alt: "Facebook", url: "#" },
    { img: youtube, alt: "YouTube", url: "#" },
    { img: twitter, alt: "Twitter", url: "#" },
    { img: telegram, alt: "Telegram", url: "#" },
  ];

  return (
    <footer className="main-footer">
      <div className="footer-container">
        {/* Left Side */}
        <div className="left-footer">
          <div className="logo1">
            <img src={logo} alt="Logo" />
            <span className="logo-text1">EM GLOBAL</span>
          </div>
          <p className="footer-desc">
            The EM Global Card transforms digital assets into real-world value with seamless
            payments, instant EMGT rewards, travel perks, and lifestyle benefits, offering users a
            smarter, borderless financial experience within one ecosystem.
          </p>
        </div>

        {/* Middle 1 */}
        <div className="middle-footer">
          <h3>Features</h3>
          <ul>
            {features.map((item, i) => (
              <li key={i}>
                <a href="#">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Middle 2 */}
        <div className="middle-footer">
          <h3>Learn</h3>
          <ul>
            {learn.map((item, i) => (
              <li key={i}>
                <a href="#">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side */}
        <div className="last-footer">
          <h3>Contact Us</h3>
          <ul>
            {contact.map((item, i) => (
              <li key={i}>
                <a href="#">{item}</a>
              </li>
            ))}
          </ul>

          <div className="social-icons">
            <p>Follow us on social platform’s</p>
            {socialLinks.map((social, i) => (
              <a key={i} href={social.url}>
                <img src={social.img} alt={social.alt} />
              </a>
            ))}
          </div>
     
        </div>
             <div></div>
      </div>

      <p className="copyright">Copyright © EMGT.io 2025.</p>
    </footer>
  );
};
