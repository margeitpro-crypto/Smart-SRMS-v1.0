import { Student, Result } from '../types';
import { Users, FileCheck, AlertCircle } from 'lucide-react';
import { calculateGPA } from '../utils/grading';

interface DashboardProps {
  students: Student[];
  results: Result[];
}

export function Dashboard({ students, results }: DashboardProps) {
  const totalStudents = students.length;
  const totalResults = results.length;
  
  const passedResults = results.filter(r => calculateGPA(r.marks) !== null).length;
  const failedResults = totalResults - passedResults;

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-zinc-900 mb-6">Dashboard Overview</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 flex items-center space-x-4">
          <div className="p-4 bg-blue-50 text-blue-600 rounded-xl">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-500">Total Students</p>
            <p className="text-2xl font-bold text-zinc-900">{totalStudents}</p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 flex items-center space-x-4">
          <div className="p-4 bg-emerald-50 text-emerald-600 rounded-xl">
            <FileCheck size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-500">Passed Results</p>
            <p className="text-2xl font-bold text-zinc-900">{passedResults}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 flex items-center space-x-4">
          <div className="p-4 bg-red-50 text-red-600 rounded-xl">
            <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-500">NG (Non Graded)</p>
            <p className="text-2xl font-bold text-zinc-900">{failedResults}</p>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 p-6">
        <h3 className="text-lg font-bold text-zinc-900 mb-4">Recent Results</h3>
        {results.length === 0 ? (
          <p className="text-zinc-500 text-sm">No results published yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs text-zinc-500 uppercase bg-zinc-50">
                <tr>
                  <th className="px-6 py-3 rounded-tl-xl">Student</th>
                  <th className="px-6 py-3">Term</th>
                  <th className="px-6 py-3">GPA</th>
                  <th className="px-6 py-3 rounded-tr-xl">Status</th>
                </tr>
              </thead>
              <tbody>
                {results.slice(-5).reverse().map((result) => {
                  const student = students.find(s => s.id === result.studentId);
                  const gpa = calculateGPA(result.marks);
                  return (
                    <tr key={result.id} className="border-b border-zinc-50 last:border-0">
                      <td className="px-6 py-4 font-medium text-zinc-900">{student?.name || 'Unknown'}</td>
                      <td className="px-6 py-4 text-zinc-600">{result.term}</td>
                      <td className="px-6 py-4 font-mono">{gpa !== null ? gpa.toFixed(2) : 'NG'}</td>
                      <td className="px-6 py-4">
                        {gpa !== null ? (
                          <span className="px-2.5 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">Passed</span>
                        ) : (
                          <span className="px-2.5 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">NG</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
