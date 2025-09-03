import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Timetable from './Pages/Timetable'; // adjust paths as needed


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Timetable />} />
        {/* Add more routes as needed */}
      </Routes>
    </Router>
  );
}

export default App;