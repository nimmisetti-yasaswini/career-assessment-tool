import React, { useState, useEffect } from 'react';
import axios from 'axios';

function CareerManager() {
  const [careers, setCareers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    title: '',
    description: '',
    categories: '',
    skills: '',
    education: ''
  });

  useEffect(() => {
    loadCareers();
  }, []);

  const loadCareers = async () => {
    const res = await axios.get('/api/careers');
    setCareers(res.data);
  };

  const saveCareer = async () => {
    const data = {
      ...form,
      categories: form.categories.split(',').map(s => s.trim()),
      skills: form.skills.split(',').map(s => s.trim())
    };

    if (editing) {
      await axios.put(`/api/admin/career/${editing}`, data);
    } else {
      await axios.post('/api/admin/career', data);
    }
    
    setShowForm(false);
    setForm({ title: '', description: '', categories: '', skills: '', education: '' });
    setEditing(null);
    loadCareers();
  };

  const editCareer = (c) => {
    setForm({
      ...c,
      categories: c.categories.join(', '),
      skills: c.skills.join(', ')
    });
    setEditing(c.id);
    setShowForm(true);
  };

  const deleteCareer = async (id) => {
    if (window.confirm('Delete this career?')) {
      await axios.delete(`/api/admin/career/${id}`);
      loadCareers();
    }
  };

  return (
    <div>
      <h2>💼 Manage Careers</h2>
      <p style={{color: '#666', marginBottom: '1.5rem'}}>Add and update career information and recommendations</p>
      <button onClick={() => setShowForm(true)} className="btn-primary">➕ Add Career</button>

      {showForm && (
        <div className="form-container">
          <h3>🎯 {editing ? 'Edit' : 'Add New'} Career</h3>
          <input
            type="text"
            placeholder="Career Title"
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
          <input
            type="text"
            placeholder="Categories (comma-separated)"
            value={form.categories}
            onChange={(e) => setForm({ ...form, categories: e.target.value })}
            className="input"
          />
          <input
            type="text"
            placeholder="Skills (comma-separated)"
            value={form.skills}
            onChange={(e) => setForm({ ...form, skills: e.target.value })}
            className="input"
          />
          <input
            type="text"
            placeholder="Education Required"
            value={form.education}
            onChange={(e) => setForm({ ...form, education: e.target.value })}
            className="input"
          />
          <div>
            <button onClick={saveCareer} className="btn-primary">Save</button>
            <button onClick={() => { setShowForm(false); setEditing(null); }} className="btn-secondary">Cancel</button>
          </div>
        </div>
      )}

      <div className="grid">
        {careers.length === 0 ? (
          <p style={{gridColumn: '1/-1', textAlign: 'center', padding: '3rem', color: '#999'}}>
            💼 No careers yet. Add your first career path!
          </p>
        ) : (
          careers.map(c => (
            <div key={c.id} className="card">
              <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>🎓</div>
              <h3>{c.title}</h3>
              <p style={{marginBottom: '1rem'}}>{c.description}</p>
              <p style={{marginBottom: '0.5rem'}}><strong>🏷️ Categories:</strong></p>
              <div style={{marginBottom: '0.8rem'}}>
                {c.categories.map((cat, i) => <span key={i} className="badge">{cat}</span>)}
              </div>
              <p><strong>🛠️ Skills:</strong> {c.skills.join(', ')}</p>
              <div style={{marginTop: '1rem'}}>
                <button onClick={() => editCareer(c)} className="btn-secondary">✏️ Edit</button>
                <button onClick={() => deleteCareer(c.id)} className="btn-danger">🗑️ Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default CareerManager;
