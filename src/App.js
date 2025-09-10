import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Timetable from './Pages/Timetable'; 
import Signin from './Pages/Signin';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Timetable />} />
        <Route path="/signin" element={<Signin />} />
        {/* Add more routes as needed */}
      </Routes>
    </Router>
  );
}

export default App;