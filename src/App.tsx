/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Students } from './components/Students';
import { Results } from './components/Results';
import { MarkSheet } from './components/MarkSheet';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Student, Result } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [students, setStudents] = useLocalStorage<Student[]>('srms_students', []);
  const [results, setResults] = useLocalStorage<Result[]>('srms_results', []);
  const [selectedResult, setSelectedResult] = useState<Result | null>(null);

  const handleViewResult = (result: Result) => {
    setSelectedResult(result);
    setActiveTab('marksheet');
  };

  const handleBackFromMarksheet = () => {
    setSelectedResult(null);
    setActiveTab('results');
  };

  return (
    <div className="flex h-screen bg-zinc-50 font-sans">
      {/* Sidebar - hide when printing */}
      <div className="print:hidden">
        <Sidebar activeTab={activeTab === 'marksheet' ? 'results' : activeTab} setActiveTab={setActiveTab} />
      </div>
      
      <main className="flex-1 overflow-y-auto print:overflow-visible">
        {activeTab === 'dashboard' && <Dashboard students={students} results={results} />}
        {activeTab === 'students' && <Students students={students} setStudents={setStudents} />}
        {activeTab === 'results' && (
          <Results 
            students={students} 
            results={results} 
            setResults={setResults} 
            onViewResult={handleViewResult} 
          />
        )}
        {activeTab === 'marksheet' && selectedResult && (
          <MarkSheet 
            student={students.find(s => s.id === selectedResult.studentId)!} 
            result={selectedResult} 
            onBack={handleBackFromMarksheet} 
          />
        )}
      </main>
    </div>
  );
}
