import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Component/Navbar/Navbar'
import { Hero } from './Component/Hero/Hero'
import { First_Section } from './Component/section-2/First_Section'
import { Second_Section } from './Component/section-3/Second_Section'
import { Third_Section } from './Component/section-4/Third_Section'
import { Fourth_Section } from './Component/section-5/Fourth_Section'
import { Fifth_Section } from './Component/section-6/Fifth_Section'
import { Six_Section } from './Component/section-7/Six_Section'
import { Seven_Section } from './Component/section-8/Seven_Section'
import { Last_Section } from './Component/section-9/Last_Section'
import { Footer } from './Component/Footer/Footer'

function App() {
 

  return (
    <>
   
      <Navbar/>
      <Hero/>
      <First_Section/>
      <Second_Section/>
      <Third_Section/>
      <Fourth_Section/>
      <Fifth_Section/>
      <Six_Section/>
      <Seven_Section/>
      <Last_Section/>
      <Footer/>
    </>
  )
}

export default App
