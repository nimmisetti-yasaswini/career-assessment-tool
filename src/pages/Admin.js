import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AssessmentManager from '../components/AssessmentManager';
import CareerManager from '../components/CareerManager';
import ResultsViewer from '../components/ResultsViewer';

function Admin() {
  const [tab, setTab] = useState('assessments');

  return (
    <div className="container">
      <div className="tabs">
        <button className={tab === 'assessments' ? 'tab active' : 'tab'} onClick={() => setTab('assessments')}>
          Assessments
        </button>
        <button className={tab === 'careers' ? 'tab active' : 'tab'} onClick={() => setTab('careers')}>
          Careers
        </button>
        <button className={tab === 'results' ? 'tab active' : 'tab'} onClick={() => setTab('results')}>
          Results
        </button>
      </div>

      {tab === 'assessments' && <AssessmentManager />}
      {tab === 'careers' && <CareerManager />}
      {tab === 'results' && <ResultsViewer />}
    </div>
  );
}

export default Admin;
