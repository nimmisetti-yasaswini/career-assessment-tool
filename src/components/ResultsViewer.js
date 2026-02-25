import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ResultsViewer() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    loadResults();
  }, []);

  const loadResults = async () => {
    const res = await axios.get('/api/admin/results');
    setResults(res.data);
  };

  return (
    <div>
      <h2>📊 Student Results</h2>
      <p style={{color: '#666', marginBottom: '1.5rem'}}>View all student assessment results and performance</p>
      {results.length === 0 ? (
        <div style={{textAlign: 'center', padding: '4rem', background: 'linear-gradient(135deg, #f8f9ff, #ffffff)', borderRadius: '15px'}}>
          <div style={{fontSize: '4rem', marginBottom: '1rem'}}>📄</div>
          <h3 style={{color: '#999'}}>No results yet</h3>
          <p style={{color: '#999'}}>Student results will appear here once they complete assessments</p>
        </div>
      ) : (
        <div>
          <div style={{marginBottom: '1.5rem', padding: '1rem', background: 'linear-gradient(135deg, #667eea, #764ba2)', color: 'white', borderRadius: '10px', textAlign: 'center'}}>
            <h3 style={{color: 'white', margin: 0}}>🎓 Total Students: {results.length}</h3>
          </div>
          <div className="grid">
            {results.map(r => (
              <div key={r.id} className="card">
                <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>👤</div>
                <h4>{r.studentName}</h4>
                <p><strong>📅 Date:</strong> {new Date(r.date).toLocaleDateString()}</p>
                <p><strong>⭐ Top Categories:</strong></p>
                <div style={{marginTop: '0.5rem', marginBottom: '0.8rem'}}>
                  {r.topCategories.map((cat, i) => <span key={i} className="badge">{cat}</span>)}
                </div>
                <p><strong>💼 Recommendations:</strong> {r.recommendations.length} careers</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ResultsViewer;
