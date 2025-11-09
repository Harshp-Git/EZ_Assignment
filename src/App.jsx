import React from 'react'
import Home from './components/home'
import Stories from './components/stories'
import Form from './components/Form'
import Services from './components/Services'
import FilmProduction from "./components/FilmProduction";
import Branding from "./components/Branding";
import ArtCuration from "./components/ArtCuration";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/form" element={<Form/>}/>
          <Route path="/stories" element={<Stories/>}/>
          <Route path="/services" element = {<Services/>}/>
          <Route path="/services/film-production" element={<FilmProduction />} />
          <Route path="/services/branding" element={<Branding />} />
          <Route path="/services/art-curation" element={<ArtCuration />} />
        </Routes>
      </Router>
    </>
  )
}

export default App