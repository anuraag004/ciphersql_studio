import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AssignmentList from './pages/AssignmentList';
import AssignmentAttempt from './pages/AssignmentAttempt';

function App() {
  return (
    <Router>
      <div className='app-container'>
        <Routes>
          <Route path="/" element={<AssignmentList />} />
          <Route path="/attempt/:id" element={<AssignmentAttempt />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;