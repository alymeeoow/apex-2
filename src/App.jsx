import { useState } from 'react'


import Home from "./components/pages/home/home"
import About from "./components/pages/about/about"
import Service from "./components/pages/services/service"
import Empowerment from "./components/pages/empowerment/empowerment"
import Contact from "./components/pages/contact/contact"
import Faq from "./components/pages/faq/faq"
import Header from "./components/layout/header"
import Footer from "./components/layout/footer"


import "./App.css"

function App() {


  return (
    <>
    <Header/>
   
    <Home/>
    <About/>
    <Service/>
        <Empowerment/>
    <Contact/>
     <Faq/>
        <Footer/>
     
    </>
  )
}

export default App
