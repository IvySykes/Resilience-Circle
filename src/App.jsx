import { useState } from 'react'
import './App.css'
import IndividualSignUp from './pages/IndividualSignUp'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import PractitionerSignUp from './pages/PractitionerSignUp';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/*" element={<IndividualSignUp />}/>
        <Route path="/Practitioner/*" element={<PractitionerSignUp />} />
      </Routes>
    </Router>
  );
}

export default App
