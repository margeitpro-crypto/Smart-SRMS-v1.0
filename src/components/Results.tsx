import React, { useState } from 'react';
import { Student, Result, SubjectMarks } from '../types';
import { generateId } from '../utils/id';
import { Plus, Eye, Trash2 } from 'lucide-react';
import { calculateGPA } from '../utils/grading';

interface ResultsProps {
  students: Student[];
  results: Result[];
  setResults: (results: Result[]) => void;
  onViewResult: (result: Result) => void;
}

export function Results({ students, results, setResults, onViewResult }: ResultsProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [term, setTerm] = useState('');
  const [subjects, setSubjects] = useState<SubjectMarks[]>([
    { subjectId: generateId(), subjectName: '', fullMarks: 100, passMarks: 35, obtainedMarks: 0 }
  ]);

  const handleAddSubject = () => {
    setSubjects([...subjects, { subjectId: generateId(), subjectName: '', fullMarks: 100, passMarks: 35, obtainedMarks: 0 }]);
  };

  const handleRemoveSubject = (index: number) => {
    setSubjects(subjects.filter((_, i) => i !== index));
  };

  const handleSubjectChange = (index: number, field: keyof SubjectMarks, value: string | number) => {
    const newSubjects = [...subjects];
    newSubjects[index] = { ...newSubjects[index], [field]: value };
    setSubjects(newSubjects);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent || !term || subjects.length === 0) return;

    const newResult: Result = {
      id: generateId(),
      studentId: selectedStudent,
      term,
      marks: subjects,
      date: new Date().toISOString().split('T')[0]
    };

    setResults([...results, newResult]);
    setIsAdding(false);
    setSelectedStudent('');
    setTerm('');
    setSubjects([{ subjectId: generateId(), subjectName: '', fullMarks: 100, passMarks: 35, obtainedMarks: 0 }]);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this result?')) {
      setResults(results.filter(r => r.id !== id));
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-zinc-900">Results</h2>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center space-x-2 bg-zinc-900 text-white px-4 py-2 rounded-xl hover:bg-zinc-800 transition-colors"
        >
          <Plus size={18} />
          <span>Add Result</span>
        </button>
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 mb-8">
          <h3 className="text-lg font-bold text-zinc-900 mb-4">Add New Result</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Student</label>
                <select
                  required
                  value={selectedStudent}
                  onChange={e => setSelectedStudent(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="">Select Student</option>
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.name} (Roll: {s.rollNo}, Class: {s.class})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Term/Examination</label>
                <input
                  required
                  type="text"
                  value={term}
                  onChange={e => setTerm(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="First Term 2080"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <h4 className="text-sm font-bold text-zinc-900">Subjects & Marks</h4>
                <button
                  type="button"
                  onClick={handleAddSubject}
                  className="text-emerald-600 hover:text-emerald-700 text-sm font-medium flex items-center space-x-1"
                >
                  <Plus size={16} />
                  <span>Add Subject</span>
                </button>
              </div>
              
              <div className="space-y-3">
                {subjects.map((subject, index) => (
                  <div key={subject.subjectId} className="flex items-center space-x-3 bg-zinc-50 p-3 rounded-xl border border-zinc-100">
                    <div className="flex-1">
                      <input
                        required
                        type="text"
                        value={subject.subjectName}
                        onChange={e => handleSubjectChange(index, 'subjectName', e.target.value)}
                        placeholder="Subject Name"
                        className="w-full px-3 py-1.5 rounded-lg border border-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div className="w-24">
                      <input
                        required
                        type="number"
                        min="1"
                        value={subject.fullMarks}
                        onChange={e => handleSubjectChange(index, 'fullMarks', Number(e.target.value))}
                        placeholder="Full"
                        className="w-full px-3 py-1.5 rounded-lg border border-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div className="w-24">
                      <input
                        required
                        type="number"
                        min="0"
                        max={subject.fullMarks}
                        value={subject.obtainedMarks}
                        onChange={e => handleSubjectChange(index, 'obtainedMarks', Number(e.target.value))}
                        placeholder="Obtained"
                        className="w-full px-3 py-1.5 rounded-lg border border-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveSubject(index)}
                      disabled={subjects.length === 1}
                      className="text-red-400 hover:text-red-600 p-1 disabled:opacity-50"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t border-zinc-100">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-4 py-2 text-zinc-600 hover:text-zinc-900 font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 font-medium transition-colors"
              >
                Save Result
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 overflow-hidden">
        {results.length === 0 ? (
          <div className="p-8 text-center text-zinc-500">
            No results added yet. Click "Add Result" to get started.
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="text-xs text-zinc-500 uppercase bg-zinc-50 border-b border-zinc-100">
              <tr>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Term</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">GPA</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {results.map((result) => {
                const student = students.find(s => s.id === result.studentId);
                const gpa = calculateGPA(result.marks);
                return (
                  <tr key={result.id} className="border-b border-zinc-50 last:border-0 hover:bg-zinc-50/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-zinc-900">{student?.name || 'Unknown'}</td>
                    <td className="px-6 py-4 text-zinc-600">{result.term}</td>
                    <td className="px-6 py-4 text-zinc-600">{result.date}</td>
                    <td className="px-6 py-4 font-mono">{gpa !== null ? gpa.toFixed(2) : 'NG'}</td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => onViewResult(result)}
                        className="text-blue-500 hover:text-blue-700 p-2 rounded-lg hover:bg-blue-50 transition-colors inline-block"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(result.id)}
                        className="text-red-500 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 transition-colors inline-block"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
