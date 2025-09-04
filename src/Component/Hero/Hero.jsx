// import React from 'react'
// import "./Hero.css"


// import heroImg from "../../assets/head-img.png"

// export const Hero = () => {
//   return (
//     <>
//     <div className="hero-section">
//     <h1>The Smarter Way to <span>Spend, Earn,</span>  and Live</h1>
//     <div className="hero-content">
      
//       <div className="inner-cont">
       
//         <p>
//           Get a sleek EM Global Card, enjoy instant rewards, travel perks,
//           and lifestyle benefits – all powered by the EMGT ecosystem.
//         </p>
//         <div className="btn">
//           <a href="#Started" className="hero-btn">Get Your EMGT Card</a>
//           <a href="#Started" className="normal-btn">Compare Tiers</a>
//         </div>
//       </div>

     
//       <div className="hero-image">
//         <img src={heroImg} alt="EM Global Card" className="img1"   alt="Hover Image"/>
//       </div>
//     </div>
//   </div>
//   </>
//   )
// }




import React from 'react'
import "./Hero.css"

import heroImg from "../../assets/head-img.png"
import hoverImg from "../../assets/cropp.png"

export const Hero = () => {
  return (
    <div className="hero-section">
      <h1>The Smarter Way to <span>Spend, Earn,</span>  and Live</h1>
      <div className="hero-content">
        
        {/* LEFT SIDE */}
        <div className="inner-cont">
          <p>
            Get a sleek EM Global Card, enjoy instant rewards, travel perks,
            and lifestyle benefits – all powered by the EMGT ecosystem.
          </p>
          <div className="btn">
            <a href="#Started" className="hero-btn">Get Your EMGT Card</a>
            <a href="#Started" className="normal-btn">Compare Tiers</a>
          </div>
        </div>

        {/* RIGHT SIDE (3 overlapping images) */}
        <div className="hero-image">
          <img 
            src={heroImg} 
            alt="EM Global Card" 
            className="img1"
            onMouseOver={e => e.currentTarget.src = hoverImg}
            onMouseOut={e => e.currentTarget.src = heroImg}
          />
          <img 
            src={heroImg} 
            alt="EM Global Card" 
            className="img2"
            onMouseOver={e => e.currentTarget.src = hoverImg}
            onMouseOut={e => e.currentTarget.src = heroImg}
          />
          <img 
            src={heroImg} 
            alt="EM Global Card" 
            className="img3"
            onMouseOver={e => e.currentTarget.src = hoverImg}
            onMouseOut={e => e.currentTarget.src = heroImg}
          />
        </div>
      </div>
    </div>
  )
}
