import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AssessmentManager() {
  const [assessments, setAssessments] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', description: '', questions: [] });

  useEffect(() => {
    loadAssessments();
  }, []);

  const loadAssessments = async () => {
    const res = await axios.get('/api/assessments');
    setAssessments(res.data);
  };

  const addQuestion = () => {
    setForm({
      ...form,
      questions: [...form.questions, { text: '', category: '', options: ['', '', '', ''] }]
    });
  };

  const updateQuestion = (idx, field, value) => {
    const questions = [...form.questions];
    questions[idx][field] = value;
    setForm({ ...form, questions });
  };

  const updateOption = (qIdx, oIdx, value) => {
    const questions = [...form.questions];
    questions[qIdx].options[oIdx] = value;
    setForm({ ...form, questions });
  };

  const removeQuestion = (idx) => {
    setForm({ ...form, questions: form.questions.filter((_, i) => i !== idx) });
  };

  const saveAssessment = async () => {
    if (editing) {
      await axios.put(`/api/admin/assessment/${editing}`, form);
    } else {
      await axios.post('/api/admin/assessment', form);
    }
    setShowForm(false);
    setForm({ title: '', description: '', questions: [] });
    setEditing(null);
    loadAssessments();
  };

  const editAssessment = (a) => {
    setForm(a);
    setEditing(a.id);
    setShowForm(true);
  };

  const deleteAssessment = async (id) => {
    if (window.confirm('Delete this assessment?')) {
      await axios.delete(`/api/admin/assessment/${id}`);
      loadAssessments();
    }
  };

  return (
    <div>
      <h2>📋 Manage Assessments</h2>
      <p style={{color: '#666', marginBottom: '1.5rem'}}>Create and manage assessment tests for students</p>
      <button onClick={() => setShowForm(true)} className="btn-primary">➕ Add Assessment</button>

      {showForm && (
        <div className="form-container">
          <h3>📝 {editing ? 'Edit' : 'Add New'} Assessment</h3>
          <input
            type="text"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="input"
          />
          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="input"
          />
          
          {form.questions.map((q, idx) => (
            <div key={idx} className="question-form">
              <h4>Question {idx + 1}</h4>
              <input
                type="text"
                placeholder="Question text"
                value={q.text}
                onChange={(e) => updateQuestion(idx, 'text', e.target.value)}
                className="input"
              />
              <input
                type="text"
                placeholder="Category"
                value={q.category}
                onChange={(e) => updateQuestion(idx, 'category', e.target.value)}
                className="input"
              />
              {q.options.map((opt, oIdx) => (
                <input
                  key={oIdx}
                  type="text"
                  placeholder={`Option ${oIdx + 1}`}
                  value={opt}
                  onChange={(e) => updateOption(idx, oIdx, e.target.value)}
                  className="input"
                />
              ))}
              <button onClick={() => removeQuestion(idx)} className="btn-danger">Remove</button>
            </div>
          ))}
          
          <button onClick={addQuestion} className="btn-secondary">+ Add Question</button>
          <div>
            <button onClick={saveAssessment} className="btn-primary">Save</button>
            <button onClick={() => { setShowForm(false); setEditing(null); }} className="btn-secondary">Cancel</button>
          </div>
        </div>
      )}

      <div className="grid">
        {assessments.length === 0 ? (
          <p style={{gridColumn: '1/-1', textAlign: 'center', padding: '3rem', color: '#999'}}>
            📄 No assessments yet. Create your first one!
          </p>
        ) : (
          assessments.map(a => (
            <div key={a.id} className="card">
              <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>📊</div>
              <h3>{a.title}</h3>
              <p>{a.description}</p>
              <div className="badge">{a.questions.length} questions</div>
              <div style={{marginTop: '1rem'}}>
                <button onClick={() => editAssessment(a)} className="btn-secondary">✏️ Edit</button>
                <button onClick={() => deleteAssessment(a.id)} className="btn-danger">🗑️ Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AssessmentManager;
