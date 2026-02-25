const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);

const readData = (file) => {
  const filePath = path.join(DATA_DIR, file);
  if (!fs.existsSync(filePath)) return file === 'results.json' ? {} : [];
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
};

const writeData = (file, data) => {
  fs.writeFileSync(path.join(DATA_DIR, file), JSON.stringify(data, null, 2));
};

app.get('/api/assessments', (req, res) => res.json(readData('assessments.json')));

app.post('/api/submit-assessment', (req, res) => {
  const { studentName, assessmentId, answers } = req.body;
  const assessments = readData('assessments.json');
  const assessment = assessments.find(a => a.id === assessmentId);
  
  if (!assessment) return res.status(404).json({ error: 'Assessment not found' });
  
  const scores = {};
  answers.forEach((answer, idx) => {
    const question = assessment.questions[idx];
    if (question?.category) {
      scores[question.category] = (scores[question.category] || 0) + (answer || 0);
    }
  });
  
  const topCategories = Object.entries(scores).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([cat]) => cat);
  const careers = readData('careers.json');
  const recommendations = careers.filter(c => topCategories.some(cat => c.categories.includes(cat))).slice(0, 5);
  
  const result = {
    id: Date.now().toString(),
    studentName,
    assessmentId,
    date: new Date().toISOString(),
    scores,
    topCategories,
    recommendations
  };
  
  const results = readData('results.json');
  results[result.id] = result;
  writeData('results.json', results);
  res.json(result);
});

app.get('/api/result/:id', (req, res) => {
  const results = readData('results.json');
  const result = results[req.params.id];
  if (!result) return res.status(404).json({ error: 'Result not found' });
  res.json(result);
});

app.get('/api/careers', (req, res) => res.json(readData('careers.json')));

app.post('/api/admin/assessment', (req, res) => {
  const assessments = readData('assessments.json');
  const newAssessment = { id: Date.now().toString(), ...req.body };
  assessments.push(newAssessment);
  writeData('assessments.json', assessments);
  res.json(newAssessment);
});

app.put('/api/admin/assessment/:id', (req, res) => {
  const assessments = readData('assessments.json');
  const idx = assessments.findIndex(a => a.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Assessment not found' });
  assessments[idx] = { ...assessments[idx], ...req.body };
  writeData('assessments.json', assessments);
  res.json(assessments[idx]);
});

app.delete('/api/admin/assessment/:id', (req, res) => {
  const assessments = readData('assessments.json');
  writeData('assessments.json', assessments.filter(a => a.id !== req.params.id));
  res.json({ success: true });
});

app.post('/api/admin/career', (req, res) => {
  const careers = readData('careers.json');
  const newCareer = { id: Date.now().toString(), ...req.body };
  careers.push(newCareer);
  writeData('careers.json', careers);
  res.json(newCareer);
});

app.put('/api/admin/career/:id', (req, res) => {
  const careers = readData('careers.json');
  const idx = careers.findIndex(c => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Career not found' });
  careers[idx] = { ...careers[idx], ...req.body };
  writeData('careers.json', careers);
  res.json(careers[idx]);
});

app.delete('/api/admin/career/:id', (req, res) => {
  const careers = readData('careers.json');
  writeData('careers.json', careers.filter(c => c.id !== req.params.id));
  res.json({ success: true });
});

app.get('/api/admin/results', (req, res) => res.json(Object.values(readData('results.json'))));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
