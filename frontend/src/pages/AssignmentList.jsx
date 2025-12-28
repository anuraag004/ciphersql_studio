import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const AssignmentList = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5001/api/assignments')
      .then(res => {
        setAssignments(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className='loader'>Loading...</div>;

  return (
    <div className='assignment-list-page'>
      <header className='main-header'>
        <h1>CipherSQLStudio</h1>
      </header>
      <main className='container'>
        <h2>Available Assignments</h2>
        <div className='assignment-grid'>
          {assignments.map(a => (
            <Link to={`/attempt/${a._id}`} key={a._id} className='assignment-card'>
              <div className='card-header'>
                <h3>{a.title}</h3>
                <span className={`badge ${a.description?.toLowerCase()}`}>{a.description}</span>
              </div>
              <p>{a.question?.substring(0, 100)}{a.question?.length > 100 ? '...' : ''}</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
};
export default AssignmentList;