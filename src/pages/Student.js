import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Student() {
  const [view, setView] = useState('home');
  const [name, setName] = useState('');
  const [assessments, setAssessments] = useState([]);
  const [currentAssessment, setCurrentAssessment] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  useEffect(() => {
    axios.get('/api/assessments').then(res => setAssessments(res.data));
  }, []);

  const startAssessment = (id) => {
    if (!name.trim()) return alert('Please enter your name');
    const assessment = assessments.find(a => a.id === id);
    setCurrentAssessment(assessment);
    setAnswers(new Array(assessment.questions.length).fill(0));
    setView('assessment');
  };

  const submitAssessment = async (e) => {
    e.preventDefault();
    const res = await axios.post('/api/submit-assessment', {
      studentName: name,
      assessmentId: currentAssessment.id,
      answers
    });
    setResult(res.data);
    setView('result');
  };

  return (
    <div className="container">
      {view === 'home' && (
        <div>
          <h2>🎓 Welcome, Student!</h2>
          <p style={{fontSize: '1.1rem', color: '#666', marginBottom: '1.5rem'}}>
            Discover your strengths and find the perfect career path
          </p>
          <input
            type="text"
            placeholder="✏️ Enter your name to begin"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input"
            style={{fontSize: '1.1rem', padding: '1rem'}}
          />
          <h3 style={{marginTop: '2rem'}}>📋 Available Assessments</h3>
          <div className="grid">
            {assessments.map(a => (
              <div key={a.id} className="card">
                <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>🎯</div>
                <h3>{a.title}</h3>
                <p>{a.description}</p>
                <div className="badge">{a.questions.length} questions</div>
                <button onClick={() => startAssessment(a.id)} className="btn-primary" style={{marginTop: '1rem', width: '100%'}}>
                  Start Assessment →
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {view === 'assessment' && currentAssessment && (
        <div>
          <button onClick={() => setView('home')} className="btn-secondary">← Back</button>
          <h2>📝 {currentAssessment.title}</h2>
          <p style={{fontSize: '1.1rem', color: '#666', marginBottom: '1rem'}}>{currentAssessment.description}</p>
          <div className="progress-bar">
            <div className="progress-fill" style={{width: `${(answers.filter(a => a > 0).length / currentAssessment.questions.length) * 100}%`}}></div>
          </div>
          <p style={{textAlign: 'center', color: '#667eea', fontWeight: '600', marginBottom: '1.5rem'}}>
            Progress: {answers.filter(a => a > 0).length} / {currentAssessment.questions.length} questions answered
          </p>
          <form onSubmit={submitAssessment}>
            {currentAssessment.questions.map((q, idx) => (
              <div key={idx} className="question">
                <p><strong>Q{idx + 1}:</strong> {q.text}</p>
                {q.options.map((opt, i) => (
                  <label key={i}>
                    <input
                      type="radio"
                      name={`q${idx}`}
                      value={i + 1}
                      onChange={() => {
                        const newAnswers = [...answers];
                        newAnswers[idx] = i + 1;
                        setAnswers(newAnswers);
                      }}
                      required
                    />
                    {opt}
                  </label>
                ))}
              </div>
            ))}
            <button type="submit" className="btn-primary" style={{width: '100%', padding: '1rem', fontSize: '1.1rem'}}>
              ✅ Submit Assessment
            </button>
          </form>
        </div>
      )}

      {view === 'result' && result && (
        <div>
          <button onClick={() => setView('home')} className="btn-secondary">← Back to Home</button>
          <h2>🎉 Your Assessment Results</h2>
          <div className="result-card">
            <h3 style={{fontSize: '1.8rem', marginBottom: '1rem'}}>Hello, {result.studentName}! 👋</h3>
            <p style={{opacity: '0.9', marginBottom: '1.5rem'}}>
              <strong>📅 Date:</strong> {new Date(result.date).toLocaleDateString()}
            </p>
            <h4 style={{fontSize: '1.4rem', marginTop: '1.5rem'}}>⭐ Your Top Strengths:</h4>
            <ul style={{fontSize: '1.1rem', lineHeight: '2'}}>
              {result.topCategories.map((cat, i) => (
                <li key={i} style={{marginBottom: '0.5rem'}}>
                  <span style={{fontSize: '1.3rem', marginRight: '0.5rem'}}>{['🥇', '🥈', '🥉'][i]}</span>
                  {cat}
                </li>
              ))}
            </ul>
            <h4 style={{fontSize: '1.4rem', marginTop: '2rem'}}>💼 Recommended Career Paths:</h4>
            {result.recommendations.length > 0 ? result.recommendations.map((career, i) => (
              <div key={i} className="career-card">
                <h5>🎯 {career.title}</h5>
                <p style={{marginBottom: '0.8rem'}}>{career.description}</p>
                <p style={{marginBottom: '0.5rem'}}><strong>🛠️ Skills:</strong> {career.skills.join(', ')}</p>
                <p><strong>🎓 Education:</strong> {career.education}</p>
              </div>
            )) : (
              <p style={{textAlign: 'center', padding: '2rem', background: 'rgba(255,255,255,0.2)', borderRadius: '10px'}}>
                Explore more careers in our database!
              </p>
            )}
            <p className="result-id" style={{marginTop: '2rem', textAlign: 'center'}}>🔖 Result ID: {result.id}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Student;
