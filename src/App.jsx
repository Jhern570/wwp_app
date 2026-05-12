import { useState } from 'react'
import { BrowserRouter, Routes, Route} from "react-router-dom";
import './App.css'
import Home from './pages/Home';

function App() {
  

  return (
    <div className="wrapper">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>}></Route>
          
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
